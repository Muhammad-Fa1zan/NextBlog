'use client'

import RichTextEditor from '@/components/Editor/RichTextEditor';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

interface Post {
  title: string;
  content: string;
  tag: string,
}

const PostBlog = () => {

  useAuthGuard()

  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [form, setForm] = useState<Post>({ title: '', content: '', tag: '' });

  const checkTrim = form.title.trim() === '' || form.content.trim() === '' || form.tag.trim() === '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (checkTrim) return setMessage('All fields are required');
    try {
      const res = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      setForm({ title: '', content: '', tag: '' });
      setMessage('Blog created successfully!');


      setTimeout(() => {
        setLoading(false);
        router.push('/profile');
      }, 1000);
    } catch (error) {
      setLoading(false);
      setMessage('❌ Failed to create blog.');
    }
  };


  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 flex flex-col items-center justify-center">
      {loading ? (
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="flex flex-col gap-2 items-center justify-center h-screen">
              <div className="animate-spin rounded-full  h-16 w-16 border-t-2 border-b-2 border-zinc-100"></div>
              <p className="text-zinc-400 text-sm">Publishing your post...</p>
            </div>
          </div>
      ) : (
        <>
          <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-10 w-full">
            <div className="w-full flex flex-col items-center px-4 py-6">
              <h1 className="text-4xl font-bold text-zinc-100">Make a Blog</h1>
              <p className="text-zinc-400 mt-1">Share your thoughts with the world</p>
            </div>
          </header>

          <div className="max-w-7xl mx-auto px-4 py-8 w-full">
            <section className="mb-12">
              <div className="bg-zinc-800 rounded-lg p-6 shadow-xl border border-zinc-700">
                <h2 className="text-2xl font-semibold mb-6 text-zinc-100">Create New Post</h2>

                <form onSubmit={handleSubmit}>
                  <div className="space-y-4">
                    {/* Title Input */}
                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-2">Title</label>
                      <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter your blog title..."
                        className="w-full px-4 py-3 bg-zinc-700 border border-zinc-600 rounded-lg text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:border-transparent"
                      />
                    </div>

                    {/* Content Textarea */}
                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-2">Content</label>
                      <textarea
                        name="content"
                        value={form.content}
                        onChange={handleChange}
                        rows={6}
                        placeholder="Write your blog content here..."
                        className="w-full px-4 py-3 bg-zinc-700 border border-zinc-600 rounded-lg text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:border-transparent resize-none"
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-2">Tag</label>
                      <input
                        name="tag"
                        value={form.tag}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter your blog Tag"
                        className="w-full px-4 py-3 bg-zinc-700 border border-zinc-600 rounded-lg text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:border-transparent"
                      />
                    </div>

                    {/* Message */}
                    {message && (
                      <p className="text-sm text-center text-green-400">{message}</p>
                    )}

                    <RichTextEditor content={form.content} onChange={(e) => setForm({ ...form, content: e })} />

                    {/* Submit Button */}
                    <button
                      disabled={loading || checkTrim}
                      type="submit"
                      className="w-full bg-zinc-600 hover:bg-zinc-500 text-zinc-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Publish Post
                    </button>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
};

export default PostBlog;
