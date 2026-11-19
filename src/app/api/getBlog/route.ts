import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req : NextRequest) {

  try {

    const {searchParams} = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1' , 10);
    const limit = parseInt(searchParams.get('limit') || '5' , 10);

    const skip = (page - 1) * limit;

    const posts = await prisma.post?.findMany({
      skip,
      take : limit,
      orderBy : {createdAt : 'desc'},
      include : {author : true , likes : true}
    });

    const totalPosts = await prisma.post.count();
    const totalPages = Math.ceil(totalPosts / limit);

    return NextResponse.json({
      posts,
      totalPosts,
      totalPages,
      currentPage : page,
    });
  } catch (error) {
    console.error("GET /api/posts error:", error);
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 });
  }
}