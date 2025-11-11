'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { IoCreateOutline } from "react-icons/io5";

type Post = {
  id: string;
  title: string;
  slug: string;
  content: string;
  author: { name: string; email: string };
  createdAt: string;
  tags: string;
};

export default function BlogCardsPage() {
  useAuthGuard();

  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [blogData, setBlogData] = useState<Post[]>([]);
  const [pagination, setPagination] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {

    const fetchBlog = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/getBlog?page=${pagination}&limit=6`, { cache: 'no-store' });
        const data = await res.json();
        setBlogData(data.posts);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      } finally {
        setLoading(false);
      }
    };
    setTimeout(() => {
      fetchBlog();
    }, 1500);


  }, [pagination]);

  const tags = Array.from(new Set(blogData?.flatMap((p) => p.tags))).sort();

  const visiblePosts = blogData?.filter((p) => {
    const matchesQuery =
      query.trim() === '' ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.content.toLowerCase().includes(query.toLowerCase());
    const matchesTag = !activeTag || p.tags?.split(',').includes(activeTag);
    return matchesQuery && matchesTag;
  });


  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-zinc-800 text-zinc-100 py-10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-zinc-100"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-zinc-800 text-zinc-100 py-10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold">Latest Blogs</h1>
              <p className="text-zinc-400 mt-1">Deep dives, experiments, and tips — read what’s new.</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2">
                <svg className="w-5 h-5 text-zinc-400 mr-2" viewBox="0 0 24 24" fill="none">
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search posts..."
                  className="bg-transparent outline-none text-zinc-200 placeholder:text-zinc-500"
                />
              </div>

              <div className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1 rounded ${viewMode === 'grid' ? 'bg-zinc-700' : 'hover:bg-zinc-700'}`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-1 rounded ${viewMode === 'list' ? 'bg-zinc-700' : 'hover:bg-zinc-700'}`}
                >
                  List
                </button>
              </div>
              <Link href={'/postblog'}>
                <button className='px-3 border border-zinc-500 py-2 bg-zinc-700 transition-all rounded-md hover:bg-zinc-800 flex items-center gap-2'>
                  <IoCreateOutline className='w-5 h-5' />
                  Create Blog
                </button>
              </Link>
            </div>
          </div>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main content */}
          <main className="lg:col-span-3">
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 gap-6' : 'flex flex-col gap-6'}>
              {visiblePosts?.map((post) => (
                <article
                  key={post.id}
                  className={`bg-zinc-800 border border-zinc-700 rounded-xl p-5 transition-shadow hover:shadow-xl ${viewMode === 'list' ? 'flex flex-row gap-5 items-start' : ''}`}
                >
                  <div className={`${viewMode === 'list' ? 'w-28 flex-shrink-0' : 'mb-3'}`}>
                    <div className="w-14 h-14 rounded-full bg-zinc-700 flex items-center justify-center text-xl font-bold text-white">
                      {post.author.name.charAt(0).toUpperCase()}
                    </div>
                    <p className="text-xs text-zinc-400 mt-2">{post.createdAt}</p>
                  </div>

                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-zinc-100 leading-snug">{post.title}</h2>
                    <p className="text-zinc-400 mt-2 line-clamp-3">{post.tags}</p>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        {post.tags?.split(',').map((tag) => (
                          <span
                            key={tag}
                            onClick={() => setActiveTag(tag)}
                            className="cursor-pointer px-2 py-1 rounded-md bg-zinc-700 hover:bg-zinc-600 transition"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <Link href={`/blog/${post.slug}`} className="text-sm text-indigo-300 hover:text-indigo-400">
                        Read more →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Empty / No results */}
            {visiblePosts?.length === 0 && (
              <div className="mt-8 bg-zinc-800 border border-zinc-700 rounded-xl p-8 text-center text-zinc-400">
                No posts match your search or filters.
              </div>
            )}

            {/* Pagination */}
            <div className="mt-8 flex items-center justify-between text-zinc-400">
              <div>Page {pagination} of {totalPages}</div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPagination(prev => Math.max(prev - 1, 1))}
                  disabled={pagination === 1}
                  className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Prev
                </button>
                <button
                  onClick={() => setPagination(prev => Math.min(prev + 1, totalPages))}
                  disabled={pagination === totalPages}
                  className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 sticky top-24">
              <h3 className="text-zinc-100 font-semibold mb-3">Filters</h3>

              <div className="mb-4">
                <p className="text-zinc-300 text-sm mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveTag(null)}
                    className={`px-3 py-1 rounded ${activeTag === null ? 'bg-zinc-700' : 'bg-zinc-800 hover:bg-zinc-700'}`}
                  >
                    All
                  </button>
                  {tags.slice(0, 10).map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTag(t)}
                      className={`px-3 py-1 rounded ${activeTag === t ? 'bg-indigo-600 text-white' : 'bg-zinc-800 hover:bg-zinc-700'}`}
                    >
                      #{t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-zinc-300 text-sm mb-2">Recent</p>
                <ul className="space-y-2 text-sm">
                  {blogData?.slice(0, 3).map((p) => (
                    <li key={p.id}>
                      <Link href={`/blog/${p.slug}`} className="text-zinc-200 hover:text-white">
                        {p.title}
                      </Link>
                      <div className="text-zinc-500 text-xs">{p.createdAt}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

