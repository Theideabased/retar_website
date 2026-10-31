import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
export const metadata: Metadata = { title: "Training & Learning", description: "Explore Retar’s focus on digital literacy, STEM, career readiness, and research." };
const areas = [
  { id: "digital-literacy", title: "Digital literacy", text: "Build confidence with everyday digital tools, online communication, and finding useful information.", topics: "Computer basics · Productivity tools · Online safety" },
  { id: "stem", title: "STEM learning", text: "Explore science, technology, engineering, and mathematics through curiosity and practical problem-solving.", topics: "Scientific thinking · Technology awareness · Practical projects" },
  { id: "career-readiness", title: "Career readiness", text: "Learn to describe your skills, prepare your CV, and approach applications with a clearer sense of direction.", topics: "CV preparation · Communication · Application preparation" },
  { id: "research", title: "Research & community learning", text: "Understand the questions that matter to communities and how evidence can support better learning experiences.", topics: "Asking questions · Finding information · Sharing knowledge" },
];
export default function ProgramsPage() {
  return <><PageIntro eyebrow="Training & learning" title="Practical skills. Lasting possibilities."><p>300+ active learners. 30+ trainings. Explore the areas that guide our learning community and the skills we want to make more accessible.</p></PageIntro><section className="section-space"><div className="site-container"><div className="section-heading"><h2>Our learning focus</h2><span className="status">New enrolments coming soon</span></div><div className="resource-grid">{areas.map((area) => <article id={area.id} className="resource-card scroll-mt-28" key={area.id}><p className="eyebrow">Learning area</p><h3>{area.title}</h3><p>{area.text}</p><p className="small-note">{area.topics}</p></article>)}</div><div className="info-panel mt-10"><h3>Looking for the next training?</h3><p>New dates, course details, and registration links will be published when confirmed. Online enrolment is not open yet.</p><Link href="/community" className="text-link mt-3">Explore our upcoming community channels →</Link></div></div></section></>;
}
