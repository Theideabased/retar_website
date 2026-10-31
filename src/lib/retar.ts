export const resumeBuilderUrl = "https://www.mantajobs.com/resume-builder/begin";

// Only expose official public channel URLs. Empty values render a coming-soon state.
function channelUrl(value: string | undefined, hosts: string[]) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && hosts.includes(url.hostname) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const channels = [
  {
    name: "WhatsApp", title: "Join our WhatsApp channel",
    description: "A place for training announcements, learning resources, and opportunity updates from Retar.",
    href: channelUrl(process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL, ["whatsapp.com", "www.whatsapp.com", "chat.whatsapp.com"]),
  },
  {
    name: "YouTube", title: "Follow us on YouTube",
    description: "Our planned home for practical tutorials, workshop recordings, and conversations that help you grow.",
    href: channelUrl(process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL, ["youtube.com", "www.youtube.com", "youtu.be"]),
  },
];

export const resources = [
  { number: "01", title: "Build your CV", description: "Put your skills, education, and experience into a resume for your next application.", href: resumeBuilderUrl, action: "Build your resume", external: true, status: "Available now" },
  { number: "02", title: "Explore our training", description: "Discover our focus areas in digital literacy, STEM, and career readiness. New enrolments are coming soon.", href: "/programs", action: "Explore training", status: "Explore" },
  { number: "03", title: "Apply for a grant", description: "Prepare your application and explore external funding directories while Retar’s grant listings take shape.", href: "/grants#apply", action: "Explore grants", status: "Retar listings coming soon" },
  { number: "04", title: "Subscribe to grants", description: "A planned grant digest to help you keep track of funding opportunities and application deadlines.", href: "/grants#subscribe", action: "See what’s coming", status: "Coming soon" },
  { number: "05", title: "Find your community", description: "Stay connected through our upcoming WhatsApp channel and learn alongside others on the same journey.", href: "/community", action: "Explore our community", status: "Channels coming soon" },
  { number: "06", title: "Learn with Retar", description: "Tutorials and workshop recordings are planned for our YouTube channel. Discover what we’re building.", href: "/community#youtube", action: "Discover our YouTube plans", status: "Coming soon" },
];
