'use client'
import Link from "next/link";
import { usePathname} from "next/navigation";
import { useEffect, useState } from "react";

interface Post {
  id: string;
  title: string;
  content: string | null;
  createdAt: Date;
  slug: string;
  authorId: string;
  tags: string | null;
}
interface User {
  id: string,
  name: string,
  email: string,
  posts: Post[]
}

export default function Home() {

  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/user', { cache: 'no-store' });
        if (!res.ok) {
          setUser(null);
          return;
        }
        const data = await res.json();
        setUser(data?.user ?? null);
      } catch (error) {
        console.error('fetch user error', error);
        setUser(null);
      }
    }

    fetchUser();
  }, [pathname]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-800 to-gray-600 flex items-center justify-center p-8">
      <div className="bg-zinc-800 px-5 py-5 mx-auto rounded-2xl shadow-2xl w-[fit-content] ">
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome {user ? user.name : 'to Blog App'}
        </h1>
        <p className="text-white  text-lg">
          The best place to share your thoughts and ideas.
        </p>
        <p className="text-white  text-lg">
          {!user && 'Click the button below to get started.'}
        </p>

        {user ? (
          <>
            <Link href={'/dashboard'}>
              <button className="mt-6 mr-3 bg-zinc-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-zinc-600 transition-colors">
                Go to Dashboard
              </button>
            </Link>
            <Link href={'/postblog'}>
              <button className="mt-6 bg-zinc-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-zinc-600 transition-colors">
                Create Blog
              </button>
            </Link>
          </>
        ) : (
          <Link href={'/login'}> <button className="mt-6 bg-zinc-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-zinc-600 transition-colors">
            Get Started
          </button>
          </Link>
        )}
      </div>
    </main>
  );
}
/*******  83b22f68-280a-4ec1-b6b6-b5b3f21047cf  *******/