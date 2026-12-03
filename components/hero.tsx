import { HeroView } from "./hero-view";
import type { DemoItem } from "./mini-demo";
import { getCode } from "@/lib/code";
import { getPattern } from "@/lib/patterns";

const DEMO_IDS = [15, 8, 4];

export function Hero() {
  const items: DemoItem[] = DEMO_IDS.map((id) => ({
    pattern: getPattern(id)!,
    code: getCode(id).javascript,
  }));
  return <HeroView items={items} />;
}
