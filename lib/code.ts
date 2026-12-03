import raw from "@/data/code.json";
import type { CodeMap } from "./languages";

const all = raw as unknown as Record<string, CodeMap>;

export function getCode(id: number): CodeMap {
  return all[String(id)];
}
