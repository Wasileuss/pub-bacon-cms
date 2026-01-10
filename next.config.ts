import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        formats: ["image/webp"],
        remotePatterns: [
        {
            protocol: "https",
            hostname: "res.cloudinary.com",
        },
        ],
        unoptimized: true,
    },

    allowedDevOrigins: [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        'local-origin.dev',
        '*.local-origin.dev'
    ],
};

export default nextConfig;
