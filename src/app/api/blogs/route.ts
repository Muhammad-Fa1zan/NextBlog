
import prisma from "@/lib/prisma";
import { verifyToken } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") 
    .replace(/\s+/g, "-") 
    .replace(/-+/g, "-"); 
}

export async function POST(req: NextRequest) {
  try {

    const user = await verifyToken(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }


    const body = await req.json();
    const { title, content , tag } = body;
    if (!title || !content) {
      return NextResponse.json({ error: "Title and slug are required" }, { status: 400 });
    }

    let slug = generateSlug(title);
    const existing = await prisma.post.findUnique({ where: { slug } })
    if (existing) {
      slug = `${slug}-${Date.now()}`; 
    }

    const newPost = await prisma.post.create({
      data: {
        title,
        content,
        slug,
        authorId: user.id,
        tags : tag,
      },
      include: { author: true },
    });

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error("POST /api/posts error:", error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
};
