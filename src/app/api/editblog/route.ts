import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { id, title, content, tags } = await req.json();

    if (!id || !title || !content || !tags) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const updatedPost = await prisma.post.update({
      where: { id },
      data: {
        title,
        content,
        tags,
      }
    });

    return NextResponse.json({ message: "Blog updated successfully", updatedPost });

  } catch (error) {
    return NextResponse.json({ error: "Failed to update blog" }, { status: 500 });
  }
};
