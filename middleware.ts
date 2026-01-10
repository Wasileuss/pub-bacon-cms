import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const token = req.cookies.get("firebaseToken")?.value;

    if (pathname.startsWith("/admin") && pathname !== "/admin/login" && !token) {
        const response = NextResponse.redirect(new URL("/admin/login", req.url));
        
        response.headers.set('Cache-Control', 'no-store, must-revalidate');
        response.headers.set('Pragma', 'no-cache');
        response.headers.set('Expires', '0');
        
        return response;
    }

    if (pathname === "/admin/login" && token) {
        const response = NextResponse.redirect(new URL("/admin", req.url));
        
        response.headers.set('Cache-Control', 'no-store, must-revalidate');
        response.headers.set('Pragma', 'no-cache');
        response.headers.set('Expires', '0');
        
        return response;
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*", "/admin"],
};