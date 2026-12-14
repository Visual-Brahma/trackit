import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import createMiddleware from "next-intl/middleware";
import environmentVariables from "./config/environment";
import { routing, type Locale } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);
const localePrefix = new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`);

const isProtectedPath = (pathname: string) =>
  pathname.startsWith("/dashboard") ||
  pathname === "/g" ||
  pathname.startsWith("/g/") ||
  pathname === "/save-report";

export async function middleware(req: NextRequest) {
  const intlResponse = intlMiddleware(req);
  if (intlResponse.headers.get("location")) {
    return intlResponse;
  }

  const session = await getToken({
    req,
    secret: environmentVariables.auth.nextAuthSecret,
  });

  const pathname = req.nextUrl.pathname;
  const locale = (pathname.match(localePrefix)?.[1] ?? routing.defaultLocale) as Locale;
  const barePathname = pathname.replace(localePrefix, "") || "/";

  if (!session?.email && isProtectedPath(barePathname)) {
    const callbackUrl = `${pathname}${req.nextUrl.search}`;
    return NextResponse.redirect(
      new URL(
        `/api/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`,
        req.url,
      ),
    );
  }

  if (session?.email && barePathname === "/") {
    const destination =
      locale === routing.defaultLocale ? "/dashboard" : `/${locale}/dashboard`;
    return NextResponse.redirect(new URL(destination, req.url));
  }

  return intlResponse;
}

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|mac/|view-attendance-report/|.*\\..*).*)",
  ],
};
