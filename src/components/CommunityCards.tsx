import { FaWhatsapp, FaYoutube } from "react-icons/fa";
import { channels } from "@/lib/retar";

export default function CommunityCards() {
  return <div className="grid gap-6 md:grid-cols-2">{channels.map((channel) => (
    <article id={channel.name.toLowerCase()} key={channel.name} className="resource-card scroll-mt-28">
      <div className="flex items-center justify-between gap-4">{channel.name === "WhatsApp" ? <FaWhatsapp className="text-3xl text-retar-brown" aria-hidden="true" /> : <FaYoutube className="text-3xl text-retar-brown" aria-hidden="true" />}<span className="status">{channel.href ? "Stay connected" : "Coming soon"}</span></div>
      <h3>{channel.title}</h3><p>{channel.description}</p>
      {channel.href ? <a href={channel.href} target="_blank" rel="noopener noreferrer" className="text-link">{channel.title} ↗<span className="sr-only"> (opens in a new tab)</span></a> : <><button disabled className="button button-disabled">{channel.title}</button><p className="small-note">Our official channel link will appear here when it launches.</p></>}
    </article>
  ))}</div>;
}
