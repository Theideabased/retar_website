import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import CommunityCards from "@/components/CommunityCards";
export const metadata: Metadata = { title: "Our Community", description: "Connect with Retar’s learning community through our upcoming WhatsApp and YouTube channels." };
export default function CommunityPage() {
  return <><PageIntro eyebrow="Learn together" title="Your journey has a community."><p>Join a growing network of 300+ active learners. We’re creating spaces to exchange ideas, discover opportunities, and keep learning.</p></PageIntro><section className="section-space"><div className="site-container"><CommunityCards /><div className="info-panel mt-10"><h2>What to expect</h2><ul className="check-list"><li>Training announcements and learning resources.</li><li>Practical tutorials and workshop recordings as they become available.</li><li>Updates on Retar’s upcoming grant and opportunity features.</li></ul><p className="small-note">These channels are being prepared. No launch date has been announced yet.</p></div></div></section></>;
}
