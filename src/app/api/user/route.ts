import prisma from "@/lib/prisma";
import { verifyToken } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";




export async function GET(req: NextRequest) {
    try {
        const userToken = await verifyToken(req);
        if (!userToken) return NextResponse.json({ user: null, message: "No token found"  }, { status: 401 });

        const userData = await prisma.user.findUnique({ where: { id: userToken.id }, include : {posts : true}});
        if(!userData) return NextResponse.json({ user: null, message: "No user found" }, { status: 401 });
       
        return NextResponse.json(
            {
                user: {
                    id: userData.id,
                    name: userData.name,
                    email: userData.email,
                    role: userData.role,
                    createdAt: userData.createdAt,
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
