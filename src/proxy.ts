import { NextRequest, NextResponse } from "next/server";
import { getToken } from "./app/(auth)/auth/auth.Actions";

export async function proxy(req: NextRequest) {
  const protectedPages = [
    "/cart",
    "/orders",
    "/profile",
    "/checkout",
    "/wishlist",
  ];
  const loginPages = [
    "/signin",
    "/signup",
    "/forget-password",
    "/reset-password",
  ];

  const pathName = req.nextUrl.pathname;

  const token = await getToken();
  if (!token && protectedPages.some((path) => path.includes(pathName))) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }
  if (token && loginPages.some((path) => path.includes(pathName))) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/orders/:path*",
    "/profile/:path*",
    "/checkout/:path*",
    "/wishlist/:path*",
    "/signin/:path*",
    "/signup/:path*",
    "/forget-password/:path*",
    "/reset-password/:path*",
  ],
};
