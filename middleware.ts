import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Homepage cache-poisoning protection: only the `url` param (?url= one-click
// download) is allowed, anything else is stripped via a redirect to the clean URL.
const ALLOWED_PARAMS = ["url"];

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (searchParams.size === 0) {
    return NextResponse.next();
  }

  const currentParams = Array.from(searchParams.keys());
  const hasUnknownParams = currentParams.some(
    (param) => !ALLOWED_PARAMS.includes(param),
  );

  if (hasUnknownParams) {
    const cleanUrl = new URL(pathname, request.url);
    ALLOWED_PARAMS.forEach((param) => {
      const value = searchParams.get(param);
      if (value) {
        cleanUrl.searchParams.set(param, value);
      }
    });
    return NextResponse.redirect(cleanUrl, 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
