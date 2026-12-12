import { homeMarkdown, howIBuildMarkdown } from "@/lib/site-content";

export const SITE = "https://gitcoder.me";

type PageKey = "home" | "how-i-build";

const PAGES: Record<
  PageKey,
  { title: string; htmlPath: string; mdPath: string; render: () => string }
> = {
  home: {
    title: "Yassine — Software Engineer",
    htmlPath: "/",
    mdPath: "/index.md",
    render: homeMarkdown,
  },
  "how-i-build": {
    title: "How I build — Software Engineer",
    htmlPath: "/how-i-build",
    mdPath: "/how-i-build.md",
    render: howIBuildMarkdown,
  },
};

const HTML_TO_KEY: Record<string, PageKey> = {
  "/": "home",
  "/how-i-build": "how-i-build",
};

const MD_TO_KEY: Record<string, PageKey> = {
  "/index.md": "home",
  "/how-i-build.md": "how-i-build",
};

function stripLocale(pathname: string): { locale: string | null; rest: string } {
  const m = pathname.match(/^\/(en|ar)(?=\/|$)(.*)/);
  if (!m) return { locale: null, rest: pathname || "/" };
  const rest = m[2] || "/";
  return { locale: m[1], rest: rest.startsWith("/") ? rest : `/${rest}` };
}

export function getContentPageByHtmlPath(pathname: string) {
  const { rest } = stripLocale(pathname);
  const normalized = rest !== "/" && rest.endsWith("/") ? rest.slice(0, -1) : rest;
  const key = HTML_TO_KEY[normalized];
  if (!key) return null;
  const page = PAGES[key];
  return { ...page, key, canonicalUrl: `${SITE}${normalized === "/" ? "/" : normalized}` };
}

export function getContentPageByMdPath(pathname: string) {
  const { rest } = stripLocale(pathname);
  const key = MD_TO_KEY[rest];
  if (!key) return null;
  const page = PAGES[key];
  return { ...page, key, canonicalUrl: `${SITE}${page.htmlPath === "/" ? "/" : page.htmlPath}` };
}

export function markdownResponse(key: PageKey) {
  const page = PAGES[key];
  const body = page.render();
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Link": `<${SITE}${page.htmlPath === "/" ? "/" : page.htmlPath}>; rel="canonical"`,
      Vary: "Accept",
    },
  });
}

export function alternateLinkHeader(mdPath: string) {
  return `<${SITE}${mdPath}>; rel="alternate"; type="text/markdown"`;
}
