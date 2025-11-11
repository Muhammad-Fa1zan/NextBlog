
import { NextResponse } from "next/server";
import bcrypt from 'bcryptjs';
import prisma from "@/lib/prisma";
import { createToken } from "@/lib/session";



export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email, password } = body;

        if (!email || !password) return NextResponse.json({ error: 'Email and Password are Required' }, { status: 400 });

        const user = await prisma.user.findUnique({ where: {email} });
        if (!user) return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });

        const isPassValid = await bcrypt.compare(password,user.password);
        if (!isPassValid) if (!user) return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });

        const token = createToken(user);

        const { password: _, ...userData } = user;
        const response =  NextResponse.json({ user: userData, message: 'Login Succesful' }, { status: 200 });
        response.cookies.set('token' , token , {
            httpOnly : true,
            secure : process.env.NODE_ENV === 'production',
            maxAge : 7 * 24 * 60 * 60,
            sameSite : 'lax',
            path : '/',
        });

        return response;

    } catch (error) {
        console.error("🔥 Login error:", error);
        return NextResponse.json({ error: "Failed to login" }, { status: 500 });
    }
};

