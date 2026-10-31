import Link from "next/link";
import { resources } from "@/lib/retar";

export default function ResourceGrid({ compact = false }: { compact?: boolean }) {
  return <div className="resource-grid">{resources.slice(0, compact ? 4 : undefined).map((resource) => (
    <article key={resource.number} className="resource-card">
      <div className="flex items-center justify-between gap-3"><span className="resource-number" aria-hidden="true">{resource.number}</span><span className={`status ${resource.status === "Available now" ? "status-live" : ""}`}>{resource.status}</span></div>
      <h3>{resource.title}</h3><p>{resource.description}</p>
      {resource.external ? <a className="text-link" href={resource.href} target="_blank" rel="noopener noreferrer">{resource.action} <span aria-hidden="true">↗</span><span className="sr-only"> (opens Manta Jobs in a new tab)</span></a> : <Link className="text-link" href={resource.href}>{resource.action} <span aria-hidden="true">→</span></Link>}
    </article>
  ))}</div>;
}
