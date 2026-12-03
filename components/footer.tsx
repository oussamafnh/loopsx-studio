import { FooterView } from "./footer-view";
import { getPattern } from "@/lib/patterns";

const PRINT_IDS = [21, 15, 4, 23, 19, 8, 22];

export function Footer() {
  const items = PRINT_IDS.map((id) => getPattern(id)!);
  return <FooterView items={items} />;
}
