import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { patterns } from "@/lib/patterns";

export default function Home() {
  return (
    <>
      <Hero />
      <Gallery patterns={patterns} />
    </>
  );
}
