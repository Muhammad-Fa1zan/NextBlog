'use client';

import { useAuthGuard } from "@/hooks/useAuthGuard";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";


interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  author: { name: string; email: string };
  createdAt: string;
  tags: string;
}

interface User {
  id: string;
  name?: string;
  role?: string;
  email?: string;
  posts?: Post[];
  createdAt?: string
  location ?: string
}

export default function ProfilePage() {
  useAuthGuard();

  const pathname = usePathname();

  const [userData, setUserData] = useState<User | null>(null);
  const [userPosts, setUserPosts] = useState<Post[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<boolean>(false);
  const [deleteToast, setDeleteToast] = useState<boolean>(false);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/user', { cache: 'no-store' });
        if (!res.ok) {
          setUserData(null);
          setUserPosts(null);
          return;
        }
        const data = await res.json();
        console.log(data);
        setUserData(data?.user ?? null);
        setUserPosts(Array.isArray(data?.user?.posts) ? data.user.posts : null);
        console.log(userData?.role + 'role');
      } catch (error) {
        console.error('fetch /api/user error', error);
        setUserData(null);
        setUserPosts(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [pathname]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch('/api/deleteblog', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });

      if (!res.ok) {
        const err = await res.text();
        console.error('delete failed', err);
        return;
      }
      setDeleteToast(false);
      setUserPosts((prev) => (prev ? prev.filter((p) => p.id !== id) : prev));
      setToast(true);
    } catch (error) {
      console.error('error deleting post', error);
      alert('Failed to delete post');
    }
  };


  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {!userData || !userPosts ? (
        <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-zinc-800 text-zinc-100 py-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-center h-screen">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-zinc-100"></div>
              <p className="ml-4 text-zinc-100">Loading...</p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {toast && (
            <div className="fixed bottom-4 right-4 transition-all bg-white text-red-700 p-4 rounded-lg text-sm font-medium">
              Blog deleted successfully
            </div>
          )}

          <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="bg-zinc-900 rounded-2xl p-8 mb-10 border border-zinc-800 relative overflow-hidden">
              <div className="absolute inset-0 opacity-5">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 2px 2px, rgb(255 255 255) 1px, transparent 0)',
                    backgroundSize: '40px 40px',
                  }}
                />
              </div>

              <div className="relative flex items-start gap-8">
                <div className="relative">
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center text-5xl font-bold text-zinc-100 border-2 border-zinc-700 shadow-xl">
                    {(userData?.name?.charAt(0) ?? '?').toUpperCase()}
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-zinc-900" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                        {userData?.name ?? 'Your name'}
                      </h1>
                      <p className="text-zinc-400 text-sm">{userData?.role ?? 'no role'}</p>
                    </div>
                    <Link href={`/editProfile/${userData?.id}`}>
                    <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors border border-zinc-700">
                      Edit Profile
                    </button>
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="flex items-center gap-3 text-zinc-300">
                      <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center border border-zinc-700">
                        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500">Email</p>
                        <p className="text-sm">{userData?.email ?? '—'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-zinc-300">
                      <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center border border-zinc-700">
                        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500">Joined</p>
                        <p className="text-sm">{userData?.createdAt?.slice(0, 10) ?? '—'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-zinc-300">
                      <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center border border-zinc-700">
                        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500">Location</p>
                        <p className="text-sm">{userData.location ?? '—'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-zinc-300">
                      <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center border border-zinc-700">
                        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500">Total Blogs</p>
                        <p className="text-sm">{userPosts ? `${userPosts.length} Posts` : '0 Posts'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">My Blogs</h2>
              <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors border border-zinc-700">
                <Link href={'/postblog'}>+ New Blog</Link>
              </button>
            </div>

            {userPosts.length === 0 && <p className="text-zinc-400">No posts found</p>}

            <div className="grid gap-6 ">
              {loading ? (
                <p className="text-zinc-400">Loading posts...</p>
              ) : (
                (userPosts ?? []).map((p) => (
                  <div key={p.id} className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-all hover:shadow-lg hover:shadow-zinc-950/50">
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                      <p className="text-zinc-400 mb-4">{p.content}</p>
                      <div className="text-zinc-500 text-sm flex items-center gap-1 ">
                        <p>Tag :</p>
                        <p className="bg-zinc-500/10 inline-block px-2 py-1 rounded-lg ">#{p.tags}</p>
                      </div>
                    </div>
                    <div className="flex justify-between px-6 pb-2 gap-3 mt-3">
                      <Link href={`/editblog/${p.id}`}>
                        <button
                          className="flex items-center gap-2 px-3 py-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg border border-blue-500/30 transition-all duration-200"
                        >
                          <FiEdit2 className="w-4 h-4" />
                          <span className="text-sm font-medium">Edit</span>
                        </button>
                      </Link>

                      <button
                        onClick={() => setDeleteToast(true)}
                        className="flex items-center gap-2 px-3 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg border border-red-500/30 transition-all duration-200"
                      >
                        <FiTrash2 className="w-4 h-4" />
                        <span className="text-sm font-medium">Delete</span>
                      </button>
                    </div>
                    {deleteToast && (
                      <div className="w-[40rem] flex flex-col transition-all  justify-between pb-5 fixed pr-2 top-1/2 left-1/2 z-100 -translate-x-1/2 -translate-y-1/2 h-[10rem] bg-zinc-700 border-1 rounded-md">
                        <div className="flex justify-center mt-8 leading-tight items-center text-white p-4 border-b-1">
                          <p className="text-[17px]">Are you sure you want to delete this blog</p>
                        </div>
                        <div className="flex justify-end gap-5 items-center ">
                          <button onClick={() => handleDelete(p.id)} className="py-1 px-2 outline-none border-none rounded-md bg-gray-500 text-[17px] ">Confirm Delete</button>
                          <button onClick={() => setDeleteToast(false)} className="py-1 px-2 outline-none border-none rounded-md bg-gray-500 text-[17px] ">Cancel</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}