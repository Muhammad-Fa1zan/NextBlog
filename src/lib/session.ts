import { User } from '@prisma/client';
import jwt from 'jsonwebtoken';
import prisma from './prisma';
import { NextRequest } from 'next/server';






const SECRET_KEY = process.env.JWT_SECRET as string;

export const createToken = (user: User) => {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
        },
        SECRET_KEY,
        { expiresIn: "7d" },
    );
};

export const verifyToken = async (reqOrToken: NextRequest | string) => {
    try {
        let token: string | undefined;

        if (typeof reqOrToken === 'string') {
            token = reqOrToken;
        }
        else {
            token = reqOrToken.cookies.get('token')?.value;
        }
        if (!token) return null;

        const verifiedToken = jwt.verify(token, SECRET_KEY) as { id: string, email: string };
        const user = await prisma.user.findUnique({ where: { id: verifiedToken.id } });
        if (!user) return null;
        return user
    } catch (error) {
        return null
    }
}