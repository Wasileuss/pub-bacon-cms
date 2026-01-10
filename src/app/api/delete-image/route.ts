import crypto from "crypto";
import { NextResponse } from "next/server";

export async function DELETE(req: Request) {
    try {
        const { publicId } = await req.json();

        if (!publicId) {
            return NextResponse.json(
                { error: "Missing publicId" },
                { status: 400 }
            );
        }

        const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/destroy`;

        const timestamp = Math.floor(Date.now() / 1000);

        const signature = crypto
        .createHash("sha1")
        .update(
            `public_id=${publicId}&timestamp=${timestamp}${process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET}`
        )
        .digest("hex");

        const formData = new URLSearchParams();
        formData.append("public_id", publicId);
        formData.append("api_key", process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY!);
        formData.append("timestamp", String(timestamp));
        formData.append("signature", signature);

        const response = await fetch(cloudinaryUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
        });

        const data = await response.json();

        if (data.result !== "ok") {
            console.error("Cloudinary response:", data);
            return NextResponse.json(
                { error: "Failed to delete image" },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Cloudinary delete error:", error);
        return NextResponse.json(
            { error: "Failed to delete image" },
            { status: 500 }
        );
    }
}
