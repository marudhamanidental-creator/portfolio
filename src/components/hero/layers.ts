export type ToothLayer = "exterior" | "enamel" | "dentin" | "pulp" | "section";

export const TOOTH_LAYERS: { id: ToothLayer; label: string; text: string }[] = [
  { id: "exterior", label: "Exterior", text: "A mandibular first molar: five cusps on the crown, two roots anchoring it in the jawbone." },
  { id: "enamel", label: "Enamel", text: "Enamel — the hardest tissue in the body — covers the crown. The roots are covered by cementum." },
  { id: "dentin", label: "Dentin", text: "Dentin forms the bulk of the tooth beneath the enamel and carries sensation towards the pulp." },
  { id: "pulp", label: "Pulp", text: "The pulp chamber and root canals hold the nerves and blood vessels that keep the tooth alive." },
  { id: "section", label: "Section", text: "A cross-section shows every layer at once: enamel, dentin and the pulp at the centre." },
];
