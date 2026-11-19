import prisma from "@/lib/prisma";
import { verifyToken } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { postId } = body ?? {};

    if (!postId) {
      return NextResponse.json({ error: "postId is required" }, { status: 400 });
    }

    const user = await verifyToken(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const existing = await prisma.like.findFirst({
      where: {
        postId,
        userId: user.id,
      },
    });

    if (existing) {
      await prisma.like.delete({
        where: { id: existing.id }
      });

      const totalLikes = await prisma.like.count({ where: { postId } });

      return NextResponse.json({
        liked: false,
        totalLikes,
      });
    } else {
      await prisma.like.create({
        data: {
          postId,
          userId: user.id,
        },
      });

      const totalLikes = await prisma.like.count({ where: { postId } });

      return NextResponse.json({
        liked: true,
        totalLikes,
      });
    }
  } catch (error) {
    console.error("likes POST error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

