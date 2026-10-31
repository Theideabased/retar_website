import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ResourceGrid from "@/components/ResourceGrid";
export const metadata: Metadata = { title: "Explore Retar", description: "Find Retar’s training, CV builder, grants, and community pages in one place." };
export default function ExplorePage() {
  return <><PageIntro eyebrow="Your Retar directory" title="One place. Several ways forward."><p>Explore our pages and resources. Start with what you need today, and see what’s coming next.</p></PageIntro><section className="section-space"><div className="site-container"><h2 className="mb-8">Find your next step</h2><ResourceGrid /><p className="small-note mt-8">“Coming soon” features are being prepared. Dates and availability will be announced here.</p></div></section></>;
}
