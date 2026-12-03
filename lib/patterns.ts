import raw from "@/data/patterns.json";
import { renderPattern, type Spec } from "./render";

export type CategoryId = "squares" | "rhombus" | "triangles" | "pyramids" | "diamonds" | "advanced";

export type Pattern = {
  id: number;
  name: string;
  nameFr: string;
  category: CategoryId;
  maxN: number;
  explain: string;
  explainFr: string;
} & Spec;

export const patterns = raw as unknown as Pattern[];

export const categoryIds: (CategoryId | "all")[] = ["all", "squares", "rhombus", "triangles", "pyramids", "diamonds", "advanced"];

export function getPattern(id: number) {
  return patterns.find((p) => p.id === id);
}

export function pad(id: number) {
  return String(id).padStart(2, "0");
}

export function previewSize(p: Pattern, maxRows = 9) {
  for (let n = 4; n > 1; n--) {
    if (renderPattern(p, n).length <= maxRows) return n;
  }
  return 2;
}
