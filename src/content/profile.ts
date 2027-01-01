export type SocialLink = { label: string; href: string };

export type Profile = {
  name: string;
  headline: string;
  tagline: string;
  location: string;
  avatarUrl?: string;
  aboutParagraphs: string[];
  highlights: { value: string; label: string }[];
  socials: SocialLink[];
  // Can be a relative path (e.g. "/resume.pdf") or an external URL (e.g. Google Drive).
  resumePath: string;
};

export const profile: Profile = {
  name: "Arpan Layek",
  headline: "Senior Software Engineer, backend and distributed systems",
  tagline: "I build backend systems that stay fast and reliable at scale, mainly with Java, Go and Kafka. Right now that means orders, pricing, billing and webhooks at Ninja Van.",
  location: "Hyderabad, India",
  avatarUrl: "/portrait.jpg",
  aboutParagraphs: [
    "I'm on the Mile0 team at Ninja Van, which owns orders, shippers, pricing, billing, webhooks and external integrations. I played a key role in the team that moved our webhook platform from a Java monolith to Go microservices, which now handle about 100 million webhooks a day at peak.",
    "I also designed its retry framework, which reaches 99.9% delivery reliability for business-critical webhooks. On the integrations side, I built core modules of the service that connects Ninja Van to enterprise shippers such as TikTok, Lazada and Shopee.",
    "More recently, I designed and built an AI support agent for our internal teams. Instead of raising a ticket and waiting for an engineer, they can ask the agent, which looks up live data and fixes known issues itself. It has significantly reduced support tickets.",
    "I started out as an intern at Urban Ladder, where one of my first wins was cutting an API's response time from 45 seconds to 0.45. I stayed on as an engineer and worked on delivery date predictions, inventory monitoring and tools for warehouse teams.",
    "These days I also lead sprint planning and daily standups, and help set engineering standards through code reviews and system design discussions. Cursor and Claude Code are part of how I build and debug.",
    "I like taking a messy problem, finding the real cause, and shipping a simple solution that lasts. That carries over to competitive programming, where I'm a Codeforces Expert and was a HackWithInfy finalist.",
  ],
  highlights: [
    { value: "100M", label: "webhooks a day at peak" },
    { value: "99.9%", label: "delivery reliability for critical webhooks" },
    { value: "50%", label: "lower webhook latency under load" },
    { value: "15+", label: "enterprise shippers onboarded" }
  ],
  socials: [
    { label: "Email", href: "mailto:layekarpan30@gmail.com" },
    { label: "GitHub", href: "https://github.com/supremo4031" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/arpan-layek-155003192/" }
  ],
  resumePath: "https://drive.google.com/file/d/1gwd5xV7OqMLBPgq7RyIRWIhgNWEAcEwS/view?usp=sharing"
};

