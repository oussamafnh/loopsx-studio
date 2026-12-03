import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Workbench } from "@/components/workbench";
import { getCode } from "@/lib/code";
import { getPattern, patterns } from "@/lib/patterns";
import { site } from "@/lib/site";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return patterns.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = getPattern(Number(id));
  if (!p) return { title: "Pattern not found", robots: { index: false } };

  const title = `${p.name} star pattern in Java, C++, C#, JavaScript and pseudocode`;
  const description = `${p.name} pattern program with nested loops. Live preview, adjustable size and character, and copy-ready code in Pseudocode, Java, C++, C#, JavaScript and TypeScript. ${p.explain}`;
  const url = `/pattern/${p.id}`;

  return {
    title: { absolute: `${p.name} Pattern Code | ${site.name}` },
    description,
    keywords: [`${p.name} pattern`, `${p.name} star pattern`, `${p.name} pattern in java`, `${p.name} pattern in c++`, ...site.keywords],
    alternates: { canonical: url },
    openGraph: { type: "article", url, siteName: site.name, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PatternPage({ params }: Params) {
  const { id } = await params;
  const pattern = getPattern(Number(id));
  if (!pattern) notFound();

  const prev = getPattern(pattern.id - 1);
  const next = getPattern(pattern.id + 1);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Gallery", item: `${site.url}/#gallery` },
          { "@type": "ListItem", position: 2, name: pattern.name, item: `${site.url}/pattern/${pattern.id}` },
        ],
      },
      {
        "@type": "TechArticle",
        headline: `${pattern.name} star pattern`,
        description: pattern.explain,
        url: `${site.url}/pattern/${pattern.id}`,
        inLanguage: "en",
        proficiencyLevel: "Beginner",
        about: "Nested loops",
        author: { "@type": "Person", name: site.author, url: site.portfolio },
        isPartOf: { "@id": `${site.url}/#website` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Workbench pattern={pattern} code={getCode(pattern.id)} prev={prev?.id ?? null} next={next?.id ?? null} />
    </>
  );
}