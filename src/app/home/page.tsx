
import { cookies } from 'next/headers'
import Home from './Home'
import { verifyToken } from '@/lib/session';
import prisma from '@/lib/prisma';

async function page() {
 
  const cookie = await cookies();
  const token =  cookie.get('token')?.value;

  let user = null;

  if(token) {
    const verifiedToken = await verifyToken(token);

    if(verifiedToken) {
       user = await prisma.user.findUnique({
        where: { id: verifiedToken.id },
        select: { id: true, name: true, email: true },
      });
    }
  }

  return (
    <>
      <Home user={user} />
    </>
  )
}

export default page
