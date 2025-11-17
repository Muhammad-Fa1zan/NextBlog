import prisma from "@/lib/prisma";
import { verifyToken } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";




export async function GET(req: NextRequest) {
    try {
        const user = await verifyToken(req);
        if (!user) return NextResponse.json({ user: null }, { status: 401 });

        const userData = await prisma.user.findUnique({ where: { id: user.id }, include : {posts : true}});
        if(!userData) return NextResponse.json({ user: null }, { status: 401 });
       
        return NextResponse.json(
            {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    createdAt: user.createdAt,
                    location : userData.location,
                    posts : userData.posts
                },
                
            },
            { status: 200 }

        )
    } catch (error) {
        console.error("GET /api/user error:", error);
        return NextResponse.json({ user: null }, { status: 500 });
    }
};
