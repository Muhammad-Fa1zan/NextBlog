import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {
    try {
        const { id, name, role, location, password, confirmPassword } = await req.json();

        if (password !== confirmPassword) return NextResponse.json({ error: 'Password do not match' }, { status: 400 });

        const user = await prisma.user.update({
            where: { id },
            data: {
                name,
                location,
                role,
                password,
            }
        });
     
        return NextResponse.json({ message: 'successful updated user ', user });
    } catch (error) {
        return NextResponse.json({ error: error, message: 'something went wrong internal' })
    }


}