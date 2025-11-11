'use client';
import { TbLogout2 } from "react-icons/tb";
import { IoPersonSharp } from "react-icons/io5";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
}

export default function Navbar() {

  const pathname = usePathname()
  const router = useRouter()
  
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/user', { cache: 'no-store' });
        const data = await res.json();
        setUser(data?.user ?? null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    setUser(null);
    router.replace('/login');
    router.refresh();
  };

  if(pathname === '/login' || pathname === '/signup') return null;

  return (
    <nav className="bg-gradient-to-r from-zinc-900 to-zinc-800 shadow-md top-0 border-b border-zinc-700 z-[100] overflow-visible relative">
      {/* User Dropdown */}
      {user && isUserMenuOpen && (
        <div
          ref={userMenuRef}
          className="absolute right-[11rem] mt-[3.75rem] w-[fit-content] bg-zinc-900 text-white rounded-xl shadow-xl py-3 border border-zinc-700 z-[9999]"
        >
          <div className="px-4 pb-3 border-b border-zinc-700">
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-zinc-400">{user.email}</p>
          </div>
          
          <div className="mt-2">
             <Link href={'/profile'}>
             <button
              className="flex items-center w-full px-4 py-2 text-zinc-200 hover:bg-zinc-800 transition rounded"
            >
              <span className="mr-2"><IoPersonSharp /></span> Profile
            </button></Link>
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-2 text-zinc-200 hover:bg-zinc-800 transition rounded"
            >
              <span className="mr-2"><TbLogout2 /></span> Logout
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-white font-bold text-2xl tracking-tight hover:scale-105 transition-transform duration-200"
          >
            MyBlog
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-zinc-300 hover:text-white transition">
              Home
            </Link>
            <Link href="/about" className="text-zinc-300 hover:text-white transition">
              About
            </Link>
            <Link href="/blogcard" className="text-zinc-300 hover:text-white transition">
              Blog
            </Link>

            {!loading && (
              user && (
                <div className="relative" ref={userMenuRef}>
                  {/* Avatar Button */}
                  <button
                    onClick={() => setIsUserMenuOpen(prev => !prev)}
                    className="text-white bg-zinc-700 hover:bg-zinc-600 font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 shadow-md"
                    aria-label="Open user menu"
                  >
                    {user.name?.charAt(0).toUpperCase()}
                  </button>
                </div>
              ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            {!loading && user && (
              <button
                onClick={() => setIsUserMenuOpen(prev => !prev)}
                className="text-white bg-zinc-700 hover:bg-zinc-600 font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 shadow-md"
              >
                {user.name.charAt(0).toUpperCase()}
              </button>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(prev => !prev)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-3 bg-zinc-900 border-t border-zinc-700">
            <Link
              href="/"
              className="block text-zinc-200 hover:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block text-zinc-200 hover:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/blog"
              className="block text-zinc-200 hover:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog
            </Link>

            {!loading && !user && (
              <>
                <Link
                  href="/login"
                  className="block text-zinc-200 hover:text-white"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="block bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-zinc-100 text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
