// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';
// import jwt from 'jsonwebtoken';

// const SECRET_KEY = process.env.JWT_SECRET!;

// export function middleware(req: NextRequest) {
//   const token = req.cookies.get('token')?.value;

//   const protectedPaths = ['/blogcard', '/postblog', '/dashboard' , '/profile'];

//   const isProtected = protectedPaths.some((path) =>
//     req.nextUrl.pathname.startsWith(path)
//   );

//   if (isProtected) {
//     if (!token) {
//       return NextResponse.redirect(new URL('/login', req.url));
//     }

//     try {
//       jwt.verify(token, SECRET_KEY);
//     } catch (err) {
//       return NextResponse.redirect(new URL('/login', req.url));
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ['/blogcard/:path*',  '/postblog/:path*', '/dashboard/:path*' , '/profile/:path*'],
// };
