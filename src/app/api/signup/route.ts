import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { createToken } from "@/lib/session";





export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, role , location , password, confirmPassword } = body;

        if (!name || !email || !role || !location || !password) return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
        if (password !== confirmPassword) return NextResponse.json({ error: 'Password do not match' }, { status: 400 });

        const existingUser = await prisma.user.findUnique({ where: { email } })
        if (existingUser) return NextResponse.json({ error: 'User Already Exists' })

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await prisma.user.create({ data: { name, role , location , email,  password: hashedPassword } });

        const token = createToken(newUser);

        const { password: _, ...userData } = newUser
        const response = NextResponse.json({ message: 'Successfully created account', user: { id: userData.id, name: userData.name, role: userData.role, location: userData.location, email: userData.email } });

        response.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60,
            sameSite : 'lax',
            path: '/',
        })

        return response;

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

}


export async function GET() {
    try {
        const user = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                role : true,
                location : true,
                email: true,
                createdAt: true               
            }
        });
        return NextResponse.json(user, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'User not Found' }, { status: 500 })
    }
}