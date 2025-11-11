import prisma from "@/lib/prisma";
import { verifyToken } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";


export  async function DELETE(req: NextRequest) {
    try {
        const user = await verifyToken(req);
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { id } = body;
        if (!id) return NextResponse.json({ error: "Blog id is required" }, { status: 400 });

        const blog = await prisma.post.findUnique({ where: { id } });
        if (!blog) return NextResponse.json({ error: "Blog not found" }, { status: 404 });

        if (blog.authorId !== user.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const deletedBlog = await prisma.post.delete({ where: { id: id } });
        return NextResponse.json(deletedBlog, { status: 200 });

    } catch (error) {
        console.error("🔥 Delete blog error:", error);
        return NextResponse.json({ error: "Failed to delete blog" }, { status: 500 });
    }
};