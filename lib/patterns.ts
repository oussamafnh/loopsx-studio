import raw from "@/data/patterns.json";
import type { Loop } from "./render";

export type CategoryId = "squares" | "rhombus" | "triangles" | "pyramids" | "diamonds";

export type Pattern = {
  id: number;
  name: string;
  category: CategoryId;
  explain: string;
  loops: Loop[];
};

export const patterns = raw as unknown as Pattern[];

export const categories: { id: CategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "squares", label: "Squares" },
  { id: "rhombus", label: "Rhombus" },
  { id: "triangles", label: "Triangles" },
  { id: "pyramids", label: "Pyramids" },
  { id: "diamonds", label: "Diamonds" },
];

export function getPattern(id: number) {
  return patterns.find((p) => p.id === id);
}

export function categoryLabel(id: CategoryId) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function pad(id: number) {
  return String(id).padStart(2, "0");
}
