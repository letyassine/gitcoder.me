import { NextRequest, NextResponse } from "next/server";
import { createProxy } from "next-i18next/proxy";
import i18nConfig from "./app/i18n/config";

const i18nProxy = createProxy(i18nConfig);

const MD_PATH: Record<string, string> = {
  "/": "/index.md",
  "/en": "/index.md",
  "/ar": "/index.md",
  "/how-i-build": "/how-i-build.md",
  "/en/how-i-build": "/how-i-build.md",
  "/ar/how-i-build": "/how-i-build.md",
};

type Media = { type: string; subtype: string; q: number };

function parseAccept(header: string | null): Media[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part) => {
      const [range, ...params] = part.trim().split(";").map((s) => s.trim());
      let q = 1;
      for (const p of params) {
        const m = p.match(/^q\s*=\s*([01](?:\.\d{0,3})?)$/i);
        if (m) q = Math.max(0, Math.min(1, parseFloat(m[1])));
      }
      const [type = "*", subtype = "*"] = range.toLowerCase().split("/");
      return { type, subtype, q };
    })
    .filter((m) => m.type && m.subtype);
}

function matches(range: Media, targetType: string, targetSubtype: string) {
  if (range.type === "*" && range.subtype === "*") return true;
  if (range.subtype === "*") return range.type === targetType;
  return range.type === targetType && range.subtype === targetSubtype;
}

function specificity(range: Media) {
  if (range.type === "*" && range.subtype === "*") return 0;
  if (range.subtype === "*") return 1;
  return 2;
}

function qualityFor(media: Media[], targetType: string, targetSubtype: string) {
  let best: { q: number; explicit: boolean; spec: number } | null = null;
  for (const r of media) {
    if (!matches(r, targetType, targetSubtype)) continue;
    const spec = specificity(r);
    const explicit = !(r.type === "*" && r.subtype === "*");
    if (!best || spec > best.spec || (spec === best.spec && r.q > best.q)) {
      best = { q: r.q, explicit, spec };
    }
  }
  return best ?? { q: 0, explicit: false, spec: -1 };
}

function prefersMarkdown(accept: string | null): "markdown" | "html" | "not-acceptable" {
  const media = parseAccept(accept);
  if (media.length === 0) return "html";
  const md = qualityFor(media, "text", "markdown");
  const html = qualityFor(media, "text", "html");
  if (md.q === 0 && html.q === 0) return "not-acceptable";
  if (md.q > html.q) return "markdown";
  if (html.q > md.q) return "html";
  // tie: serve Markdown only when the client named text/markdown explicitly
  if (md.q > 0 && md.explicit && md.spec >= 2) return "markdown";
  return "html";
}

function withVary(res: NextResponse) {
  const existing = res.headers.get("Vary");
  if (!existing) res.headers.set("Vary", "Accept");
  else if (!existing.toLowerCase().split(",").map((s) => s.trim()).includes("accept")) {
    res.headers.set("Vary", `${existing}, Accept`);
  }
  return res;
}

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  if (pathname.endsWith(".md") || pathname.endsWith(".txt")) {
    return withVary(NextResponse.next());
  }

  const normalized = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const mdPath = MD_PATH[normalized];
  if (mdPath) {
    const pref = prefersMarkdown(req.headers.get("accept"));
    if (pref === "markdown") {
      const url = req.nextUrl.clone();
      url.pathname = mdPath;
      return withVary(NextResponse.rewrite(url));
    }
    if (pref === "not-acceptable") {
      return withVary(
        new NextResponse("Not Acceptable", {
          status: 406,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        }),
      );
    }
    return withVary(i18nProxy(req));
  }

  return i18nProxy(req);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js|site.webmanifest|llms.txt|robots.txt|sitemap.xml|.*\\.md$).*)",
  ],
};
