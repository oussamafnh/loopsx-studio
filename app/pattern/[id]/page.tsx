import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Workbench } from "@/components/workbench";
import { getCode } from "@/lib/code";
import { getPattern, patterns } from "@/lib/patterns";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return patterns.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = getPattern(Number(id));
  if (!p) return {};
  return {
    title: `${p.name} pattern`,
    description: `${p.name} star pattern with loop code in Pseudocode, Java, C++, C#, JavaScript and TypeScript. ${p.explain}`,
  };
}

export default async function PatternPage({ params }: Params) {
  const { id } = await params;
  const pattern = getPattern(Number(id));
  if (!pattern) notFound();

  const prev = getPattern(pattern.id - 1);
  const next = getPattern(pattern.id + 1);

  return (
    <Workbench
      pattern={pattern}
      code={getCode(pattern.id)}
      prev={prev ? { id: prev.id, name: prev.name } : null}
      next={next ? { id: next.id, name: next.name } : null}
    />
  );
}
