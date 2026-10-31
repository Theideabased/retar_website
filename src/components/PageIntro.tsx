import Link from "next/link";

export default function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return <section className="page-intro"><div className="site-container"><Link href="/" className="text-link mb-8">← Back to home</Link><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><div className="intro-copy">{children}</div></div></section>;
}
