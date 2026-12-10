import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { buildTooth, NECK_Y } from "./toothGeometry";
import type { ToothLayer } from "./layers";

const SCALE = 2.15;

/** Target opacity of each layer for each exploration mode. */
const MODES: Record<ToothLayer, { enamel: number; cementum: number; dentin: number; pulp: number; section: boolean }> = {
  exterior: { enamel: 1, cementum: 1, dentin: 1, pulp: 1, section: false },
  enamel: { enamel: 1, cementum: 0.14, dentin: 0.22, pulp: 0.5, section: false },
  dentin: { enamel: 0.1, cementum: 0.1, dentin: 1, pulp: 1, section: false },
  pulp: { enamel: 0.08, cementum: 0.08, dentin: 0.16, pulp: 1, section: false },
  section: { enamel: 1, cementum: 1, dentin: 1, pulp: 1, section: true },
};

function Tooth({ layer, reduceMotion }: { layer: ToothLayer; reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { gl, size } = useThree();
  const mobile = size.width < 640;

  // Clipping planes, defined in the tooth's local space and moved into world space every frame.
  const planes = useMemo(() => {
    const neckLocal = new THREE.Plane(new THREE.Vector3(0, 1, 0), -NECK_Y * SCALE); // keeps y > neck (enamel)
    const rootLocal = new THREE.Plane(new THREE.Vector3(0, -1, 0), NECK_Y * SCALE); // keeps y < neck (cementum)
    const sectionLocal = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.0); // keeps back half
    return {
      neckLocal, rootLocal, sectionLocal,
      neck: neckLocal.clone(), root: rootLocal.clone(), section: sectionLocal.clone(),
      off: new THREE.Plane(new THREE.Vector3(0, 0, -1), 100),
    };
  }, []);

  const mats = useMemo(() => {
    const enamel = new THREE.MeshPhysicalMaterial({
      color: "#efe8da", roughness: 0.24, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12,
      sheen: 0.6, sheenColor: new THREE.Color("#fff6e6"), sheenRoughness: 0.5,
      transparent: true, side: THREE.DoubleSide,
    });
    const cementum = new THREE.MeshPhysicalMaterial({
      color: "#ece0c6", roughness: 0.55, clearcoat: 0.3, transparent: true, side: THREE.DoubleSide,
    });
    const dentin = new THREE.MeshPhysicalMaterial({
      color: "#e2c48f", roughness: 0.5, clearcoat: 0.3, transparent: true, side: THREE.DoubleSide,
    });
    const pulp = new THREE.MeshPhysicalMaterial({
      color: "#b8574f", roughness: 0.4, clearcoat: 0.6, emissive: new THREE.Color("#5a1a16"), emissiveIntensity: 0.35,
      transparent: true, side: THREE.DoubleSide,
    });
    return { enamel, cementum, dentin, pulp };
  }, []);

  const meshes = useMemo(() => {
    const { outer, dentin, pulp } = buildTooth(mobile ? 56 : 72, { outer: mats.enamel, dentin: mats.dentin, pulp: mats.pulp });
    const root = new THREE.Mesh(outer.geometry, mats.cementum);
    outer.renderOrder = 3; root.renderOrder = 3; dentin.renderOrder = 2; pulp.renderOrder = 1;
    for (const m of [outer, root, dentin, pulp]) { m.castShadow = true; m.scale.setScalar(SCALE); }
    return { outer, root, dentin, pulp };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    gl.localClippingEnabled = true;
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
      [meshes.outer, meshes.dentin, meshes.pulp].forEach((m) => m.geometry.dispose());
    };
  }, [gl, mats, meshes]);

  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);

  const spin = useRef(0);
  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(delta, 0.05);
    const target = MODES[layer];

    // Slow natural rotation + cursor-responsive tilt (both eased).
    // In section mode the specimen turns to face the viewer so the cut surface stays visible.
    if (!reduceMotion && !target.section) spin.current += d * 0.16;
    const tiltX = reduceMotion ? 0 : pointer.current.y * 0.12;
    const tiltY = reduceMotion ? 0 : pointer.current.x * (target.section ? 0.25 : 0.35);
    const facing = Math.round(spin.current / (Math.PI * 2)) * Math.PI * 2 - 0.35;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, (target.section ? facing : spin.current) + tiltY, target.section ? 2 : 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.12 + tiltX, 3, d);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -0.06, 3, d);
    if (!reduceMotion) g.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.05;

    // Ease layer opacities; depth writes only when a layer is effectively solid.
    const ease = (m: THREE.Material, to: number) => {
      m.opacity = THREE.MathUtils.damp(m.opacity, to, 4, d);
      m.depthWrite = m.opacity > 0.96;
      m.visible = m.opacity > 0.01;
    };
    ease(mats.enamel, target.enamel);
    ease(mats.cementum, target.cementum);
    ease(mats.dentin, target.dentin);
    ease(mats.pulp, target.pulp);

    // Smooth camera dolly — closer for the inner layers.
    const camZ = layer === "pulp" ? 6.4 : layer === "exterior" ? 7.6 : 7.0;
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, camZ, 2, d);
    state.camera.lookAt(0, 0, 0);

    g.updateMatrixWorld();
    planes.neck.copy(planes.neckLocal).applyMatrix4(g.matrixWorld);
    planes.root.copy(planes.rootLocal).applyMatrix4(g.matrixWorld);
    planes.section.copy(planes.sectionLocal).applyMatrix4(g.matrixWorld);
    const section = target.section ? [planes.section] : [];
    mats.enamel.clippingPlanes = [planes.neck, ...section];
    mats.cementum.clippingPlanes = [planes.root, ...section];
    mats.dentin.clippingPlanes = section;
    mats.pulp.clippingPlanes = section;
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <primitive object={meshes.pulp} />
      <primitive object={meshes.dentin} />
      <primitive object={meshes.outer} />
      <primitive object={meshes.root} />
    </group>
  );
}

export default function ToothModel3D({ layer, reduceMotion, active }: { layer: ToothLayer; reduceMotion: boolean; active: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 10], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.98;
      }}
      aria-hidden
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff4e2" castShadow />
      <directionalLight position={[-4, 2, -3]} intensity={0.9} color="#a8b8aa" />
      <spotLight position={[0, 6, 2]} angle={0.5} penumbra={1} intensity={8} color="#ffffff" />
      <Tooth layer={layer} reduceMotion={reduceMotion} />
      <ContactShadows position={[0, -1.95, 0]} opacity={0.32} scale={6} blur={2.8} far={3} color="#173b3a" />
      {/* Studio reflections built from local light panels — no HDR download. */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#fff8ec" position={[0, 4, 2]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#c3a779" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer form="rect" intensity={1} color="#a8b8aa" position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer form="ring" intensity={0.8} color="#ffffff" position={[0, 0, 6]} scale={3} />
      </Environment>
    </Canvas>
  );
}
