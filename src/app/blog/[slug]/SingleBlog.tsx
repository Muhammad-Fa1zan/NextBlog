"use client";

import React from "react";
import { User, Calendar, BookOpen, Tag, } from "lucide-react";
import Link from "next/link";

type Post = {
  id: string;
  title: string;
  slug: string;
  content: string;
  author: { name: string; email: string };
  createdAt: string;
  tags?: string[];
  image?: string;
};

const BlogClient = ({ post }: { post: Post }) => {

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
      <article className="max-w-4xl mx-auto bg-zinc-900 rounded-3xl shadow-xl border border-zinc-800 p-8 sm:p-12 space-y-10 transition hover:shadow-indigo-600/10 duration-300">

        {/* --- Cover Image --- */}
        {post.image && (
          <div className="overflow-hidden rounded-2xl border border-zinc-800">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}

        {/* --- Title --- */}
        <header>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-white mb-4 tracking-tight">
            {post.title}
          </h1>

          {/* Tags */}
          {/* --- Tags --- */}
          {post.tags && (
            <div className="flex flex-wrap gap-2">
              {Array.isArray(post.tags)
                ? post.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1 text-xs font-medium bg-zinc-800 px-3 py-1 rounded-full text-indigo-400 border border-zinc-700"
                  >
                    <Tag size={12} />
                    {tag}
                  </span>
                ))
                : null}
            </div>
          )}
        </header>

        {/* --- Author Section --- */}
        <div className="flex items-center space-x-4 p-4 bg-zinc-800 rounded-xl border border-zinc-700">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xl font-bold text-white">
            {post.author.name.charAt(0)}
          </div>

          <div>
            <div className="text-sm font-semibold text-zinc-200 flex items-center">
              <User className="w-4 h-4 mr-2 text-indigo-400" />
              {post.author.name}
            </div>
            <div className="text-xs text-zinc-500 mt-1 flex items-center">
              <Calendar className="w-3 h-3 mr-1.5 text-indigo-400" />
              Published on{" "}
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </div>
          </div>
        </div>

        {/* --- Blog Content --- */}
        <section className="space-y-6 text-lg leading-relaxed text-zinc-300">
          {post.content.split("\n").map((paragraph, index) => (
            <p
              key={index}
              className="first-letter:text-3xl first-letter:font-extrabold first-letter:text-indigo-400"
            >
              {paragraph.trim()}
            </p>
          ))}
        </section>

        {/* --- Back Button --- */}
        <div className="pt-8 border-t border-zinc-800 text-center">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 font-medium rounded-full text-white bg-indigo-600 hover:bg-indigo-500 transition shadow-md shadow-indigo-500/20"
          >
            <BookOpen size={18} />
            Back to All Posts
          </Link>
        </div>
      </article>

      {/* Footer */}
      <footer className="text-center mt-12 text-xs text-zinc-600">
        © {new Date().getFullYear()} — Built by {post.author.name}🧠
      </footer>
    </div>
  );
};

export default BlogClient;
