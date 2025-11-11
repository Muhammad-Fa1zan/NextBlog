import { NextResponse } from "next/server";



export function  POST() {
    try {
        const response = NextResponse.json({message : 'Sucessfull logout'}) ;

        response.cookies.set('token' , '' , {
        httpOnly : true,
        secure : process.env.NODE_ENV === 'production',
        expires : new Date(0),
        path : '/',
        },)
        return response
    } catch (error) {
       return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}