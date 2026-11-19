"use client";

import { useState } from "react";
import Link from "next/link";
import { IoCreateOutline } from "react-icons/io5";
import { AiOutlineLike } from "react-icons/ai";
import { AiFillLike } from "react-icons/ai";
type Post = {
  id: string;
  title: string;
  slug: string;
  content: string;
  author: { name: string; email: string };
  createdAt: string;
  tags: string | null; 
};

export default function BlogClient({
  initialPosts,
  totalPages,
  initialPage,
}: {
  initialPosts: Post[];
  totalPages: number;
  initialPage: number;
}) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [likedPostIds, setLikedPostIds] = useState<Set<string>>(() => new Set());

  const fetchPage = async (newPage: number) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/getBlog?page=${newPage}&limit=6`);
      const data = await res.json();
      setPosts(data.posts);
      setPage(newPage);
      setActiveTag(null);
    } catch (error) {
      console.error("Failed to fetch blogs:", error);
    } finally {
      setLoading(false);
    }
  };


  const allTags = Array.from(
    new Set(posts.flatMap((p) => (p.tags || "").split(",").map(tag => tag.trim())))
  );
  const sortedTags = allTags.filter(tag => tag !== '').sort();

  const handleTagClick = (tag: string | null) => {
    setActiveTag((prevTag) => (prevTag === tag ? null : tag));
    setQuery("");
  };

  const visiblePosts = posts.filter((p) => {
    const matchesQuery =
      query.trim() === "" ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.content.toLowerCase().includes(query.toLowerCase());

    const postTags = (p.tags || "").split(",").map(tag => tag.trim());
    const matchesTag = !activeTag || postTags.includes(activeTag);

    return matchesQuery && matchesTag;
  });

  const handleLike = (id: string) => {
    setLikedPostIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold">Latest Blogs</h1>
            <p className="text-zinc-400 mt-1">
              Deep dives, experiments, and tips — read what’s new.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2">
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveTag(null);
                }}
                placeholder="Search posts..."
                className="bg-transparent outline-none text-zinc-200 placeholder:text-zinc-500"
              />
            </div>

            <div className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1 rounded ${viewMode === "grid" ? "bg-zinc-700" : "hover:bg-zinc-700"}`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-1 rounded ${viewMode === "list" ? "bg-zinc-700" : "hover:bg-zinc-700"}`}
              >
                List
              </button>
            </div>

            <Link href={"/postblog"}>
              <button className="px-3 border border-zinc-500 py-2 bg-zinc-700 transition-all rounded-md hover:bg-zinc-800 flex items-center gap-2">
                <IoCreateOutline className="w-5 h-5" />
                Create Blog
              </button>
            </Link>
          </div>
        </header>

        <section className="mb-8 p-4 bg-zinc-900 border border-zinc-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">Filter by Tag:</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleTagClick(null)}
              className={`px-3 py-1 text-sm rounded-full transition ${activeTag === null
                  ? "bg-indigo-600 text-white font-bold"
                  : "bg-zinc-700 hover:bg-zinc-600 text-zinc-200"
                }`}
            >
              #All ({posts.length})
            </button>

          
            {sortedTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className={`px-3 py-1 text-sm rounded-full transition ${activeTag === tag
                    ? "bg-indigo-600 text-white font-bold"
                    : "bg-zinc-700 hover:bg-zinc-600 text-zinc-200"
                  }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </section>


        {/* Main Content */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin h-12 w-12 border-t-2 border-b-2 border-zinc-100 rounded-full" />
          </div>
        ) : visiblePosts.length === 0 ? (
          <p className="text-zinc-400 text-center py-10">
            No posts found matching your current filter.
          </p>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-6"
            }
          >
            {visiblePosts.map((post) => (
              <article
                key={post.id}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:shadow-xl transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <h2 className="text-white cursor-pointer bg-zinc-700 hover:bg-zinc-600 font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 shadow-md">{post.author.name.charAt(0).toUpperCase()}</h2>
                    <h2 className="text-xl font-semibold">{post.title}</h2>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <h1 className="">1</h1>
                  <button
                    type="button"
                    onClick={() => handleLike(post.id)}
                    aria-label={likedPostIds.has(post.id) ? "Unlike post" : "Like post"}
                    aria-pressed={likedPostIds.has(post.id)}
                    className={`group rounded-full p-2 transition-colors duration-200 ease-out hover:bg-indigo-500/10 hover:text-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      likedPostIds.has(post.id) ? "text-indigo-400" : "text-zinc-400"
                    }`}
                  >
                    {likedPostIds.has(post.id) ? (
                      <AiFillLike className="h-6 w-6 transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-95" />
                    ) : (
                      <AiOutlineLike className="h-6 w-6 transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-95" />
                    )}
                  </button>
                  </div>

                </div>
                <p className="text-zinc-400 mt-2 line-clamp-3">{post.content}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-2">
                    {(post.tags || "").split(",").map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-1 text-xs rounded-md ${tag.trim() === activeTag ? "bg-indigo-700" : "bg-zinc-700"
                          }`}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-indigo-400 hover:text-indigo-300"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => fetchPage(page - 1)}
            disabled={page === 1 || loading}
            className="px-4 py-2 bg-zinc-800 border border-zinc-700 rounded hover:bg-zinc-700 disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-zinc-500">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => fetchPage(page + 1)}
            disabled={page === totalPages || loading}
            className="px-4 py-2 bg-zinc-800 border border-zinc-700 rounded hover:bg-zinc-700 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}