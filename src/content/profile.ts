export type SocialLink = { label: string; href: string };

export type Profile = {
  name: string;
  headline: string;
  tagline: string;
  location: string;
  avatarUrl?: string;
  aboutParagraphs: string[];
  highlights: string[];
  socials: SocialLink[];
  // Can be a relative path (e.g. "/resume.pdf") or an external URL (e.g. Google Drive).
  resumePath: string;
};

export const profile: Profile = {
  name: "Arpan Layek",
  headline: "Senior Software Engineer | Backend & Distributed Systems",
  tagline: "I work on orders, pricing, billing and webhooks at Ninja Van, mainly in Java, Go and Kafka.",
  location: "Hyderabad, India",
  avatarUrl: "/profile_image_new.jpg",
  aboutParagraphs: [
    "I'm a Senior Software Engineer at Ninja Van, where I build backend systems that stay fast and reliable at scale. I work mainly with Java, Go and Kafka, and I played a key role in the team that moved our webhook platform from a Java monolith to Go microservices, which now handle about 100 million webhooks a day at peak.",
    "I like taking a messy problem, finding the real cause, and shipping a simple solution that lasts.",
  ],
  highlights: ["Microservices", "Distributed Systems", "Event-driven Architecture", "API design & performance", "Data Structures & Algorithms"],
  socials: [
    { label: "Email", href: "mailto:layekarpan30@gmail.com" },
    { label: "GitHub", href: "https://github.com/supremo4031" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/arpan-layek-155003192/" }
  ],
  resumePath: "https://drive.google.com/file/d/1XaHQsJ658Qgj6EShNZ0vIlQcNpoz_K8L/view?usp=sharing"
};

