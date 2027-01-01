export type ExperienceItem = {
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  // Wrap a phrase in ** to make it stand out.
  highlights: string[];
  stack?: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Ninja Van",
    role: "Senior Software Engineer 1",
    location: "Remote",
    start: "Nov 2026",
    end: "Present",
    highlights: [
      "Senior backend engineer on the Mile0 team, which owns orders, shippers, pricing, billing, webhooks and external platform integrations.",
      "Lead sprint planning and daily standups, and drive engineering standards through code reviews and system design discussions.",
      "Use Cursor and Claude Code to speed up feature delivery and root-cause debugging."
    ],
    stack: ["Java", "Go", "Cursor", "Claude Code"]
  },
  {
    company: "Ninja Van",
    role: "Software Engineer 2",
    location: "Hyderabad, India",
    start: "Mar 2024",
    end: "Nov 2026",
    highlights: [
      "Designed and built an AI support agent that looks up live data and fixes known issues for internal teams, **significantly reducing support tickets**.",
      "Made the agent production-ready with intent-based routing, guardrails, rate limits, session management, conversation history and observability, using Python, Strands Agents and Gemini.",
      "Played a key role in moving the webhook platform from a Java monolith to Go microservices with Kafka, helping scale it **100×** to a peak of about **100 million webhooks a day**.",
      "Designed a retry framework with exponential backoff (up to 10 retries), reaching **99.9% delivery reliability** for business-critical webhooks.",
      "Cut average webhook latency **by 50%** under high load using Kafka pre- and post-processing pipelines.",
      "Built core modules of the External Platform Integration service, helping onboard **15+ enterprise shippers**, including TikTok, Lazada and Shopee, and contributing to a **10% rise in B2B order volume**.",
      "Helped shape the design of the Webhook History service, which provides daily SLA reports and alerts and cut manual debugging time **by 70%**."
    ],
    stack: ["Go", "Java", "Kafka", "Microservices", "Python", "Strands Agents", "Gemini"]
  },
  {
    company: "Urban Ladder (Reliance Retail)",
    role: "Software Development Engineer I",
    location: "Bangalore, India",
    start: "Jul 2022",
    end: "Mar 2024",
    highlights: [
      "Spearheaded performance improvements to the Promise Engine, which predicts delivery dates, using Spring Boot and Redis, **halving API response time**.",
      "Designed an asynchronous system with RabbitMQ to decouple microservices, preventing **500+ failures a day**.",
      "Created Grafana dashboards and alerts to catch inventory SLA mismatches.",
      "Built ReactJS dashboards that simplified logistics configuration.",
      "Added bulk image upload to the logistics Android app, speeding up warehouse quality checks."
    ],
    stack: ["Java", "Spring Boot", "Redis", "RabbitMQ", "React", "Grafana", "Android"]
  },
  {
    company: "Urban Ladder (Reliance Retail)",
    role: "Software Development Intern",
    location: "Bangalore, India",
    start: "Dec 2021",
    end: "Jun 2022",
    highlights: [
      "Cut API latency by 99%, **from 45s to 0.45s**, by fixing N+1 queries with eager loading.",
      "Added auto-reconnection to Ruby on Rails background workers, eliminating job failures caused by Beanstalkd connection drops."
    ],
    stack: ["Ruby on Rails", "Beanstalkd"]
  }
];

