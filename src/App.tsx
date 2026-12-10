import { LazyMotion, domAnimation } from "framer-motion";
import { AppRoutes } from "./routes/AppRoutes";
import "./styles/fonts";

export default function App() {
  // LazyMotion + `m` components ship only the animation features the site uses.
  return (
    <LazyMotion features={domAnimation} strict>
      <AppRoutes />
    </LazyMotion>
  );
}
