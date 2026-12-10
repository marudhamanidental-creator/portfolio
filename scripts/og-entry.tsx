import { renderToStaticMarkup } from "react-dom/server";
import { Illustration } from "../src/components/illustrations/Illustration";
import type { IllustrationKey } from "../src/types/content";

export const KEYS: IllustrationKey[] = ["tooth", "implant", "wisdom", "trauma", "pathology", "tmj", "orthognathic", "infection"];
export const svg = (k: IllustrationKey) => renderToStaticMarkup(<Illustration name={k} />);
