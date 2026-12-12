import { createProxy } from "next-i18next/proxy";
import i18nConfig from "./app/i18n/config";

export const proxy = createProxy(i18nConfig);

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js|site.webmanifest|llms.txt|robots.txt|sitemap.xml|.*\\.md$).*)",
  ],
};
