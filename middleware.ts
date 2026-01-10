import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const token = req.cookies.get("firebaseToken")?.value;

    if (pathname === "/admin/login" && token) {
        return NextResponse.redirect(new URL("/admin", req.url));
    }

    if (pathname.startsWith("/admin") && pathname !== "/admin/login" && !token) {
        return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin", "/admin/:path*"],
};