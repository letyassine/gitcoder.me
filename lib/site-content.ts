import enHome from "@/app/i18n/locales/en/home.json";
import enHow from "@/app/i18n/locales/en/how-i-build.json";
import { previousJobs, currentJobs } from "@/data/experience-data";
import { projects } from "@/data/projects-data";
import CONTACT_LINKS from "@/data/contact-links";
import BOOKS from "@/data/books";
import TECH_STACK from "@/data/tech-stack";

const SITE = "https://gitcoder.me";

function fmtJob(j: { title: string; companyName?: string; companyLink?: string; location?: string; date: string }) {
  const place = j.companyName
    ? j.companyLink
      ? `[${j.companyName}](${j.companyLink})`
      : j.companyName
    : null;
  const meta = [place, j.location, j.date].filter(Boolean).join(" · ");
  return `- **${j.title}**${meta ? ` — ${meta}` : ""}`;
}

function contactLine(label: string, link: string) {
  if (label === "Email") return `- Email: mailto:${link}`;
  return `- ${label}: ${link}`;
}

export function homeMarkdown(): string {
  const t = enHome as Record<string, any>;
  const about = t.AboutMeContent || {};
  const tech = TECH_STACK.map((x) => x.name).join(", ");
  const books = BOOKS.map((b) => b.title).join(", ");

  return `# Yassine — Software Engineer

> ${t.HeroTitleFocused} ${t.HeroTitleRest}

## ${t.AboutMe}

${about.Paragraph1 || ""}

${about.Paragraph2 || ""}

${about.Paragraph3 || ""}
Tech: ${tech}

## ${t.Experience}

### ${t.Current}

${currentJobs.map(fmtJob).join("\n")}

### ${t.Previous}

${previousJobs.map(fmtJob).join("\n")}

## ${t.Projects}

${projects
  .map((p) => {
    const tags = p.tags?.length ? ` (${p.tags.join(", ")})` : "";
    const note = p.note ? ` — ${p.note}` : "";
    return `- [${p.title}](${p.link})${tags}${note}`;
  })
  .join("\n")}

## ${t.Bookshelf}

${books}

## ${t.Contact}

${CONTACT_LINKS.map((c) => contactLine(c.label, c.link)).join("\n")}
- Book a call: https://cal.com/gitcoder/30min

## Pages

- [Home](${SITE}/)
- [How I build](${SITE}/how-i-build)
`;
}

export function howIBuildMarkdown(): string {
  const t = enHow as Record<string, string>;
  const pick = (k: string) => t[k] ?? k;

  return `# ${pick("How I build")}

${pick("How I build things and my experience.")}

${pick("I build modern, scalable web applications that are fast, maintainable, and production‑ready from day one.")}

${pick("When you work with me, you don't just get features — you get clean architecture, thoughtful structure, and a codebase that won't slow you down six months later.")}

## ${pick("My Stack")}

${pick("I use tools that reduce friction and speed up delivery:")}

- **${pick("Next.js 16 —")}** ${pick("Full‑stack React with server components and streaming")}
- **${pick("tRPC + React Query —")}** ${pick("End‑to‑end type safety and smart data caching")}
- **${pick("Cloudflare R2 —")}** ${pick("Secure, cost‑efficient file storage")}
- **${pick("Tailwind CSS —")}** ${pick("Fast, consistent UI development")}
- **${pick("Zustand, Motion, date‑fns —")}** ${pick("Clean state, smooth UX, reliable utilities")}
- **${pick("Prettier —")}** ${pick("Consistent, readable code")}

${pick("This stack lets me move fast without sacrificing quality.")}

## ${pick("Built to Scale")}

${pick("I focus on:")}

- ${pick("Performance")}
- ${pick("Type safety")}
- ${pick("Clear structure")}
- ${pick("Fast iteration")}

${pick("I also use AI to accelerate test writing and reduce boilerplate — so we ship with confidence, not guesswork.")}

${pick("If you're building a SaaS, dashboard, or modern web platform, I can help you ship faster with a foundation that lasts.")}
`;
}
