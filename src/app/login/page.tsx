'use client'

import { ChangeEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';



interface LoginFormProps {
  email: string;
  password: string
}
const LoginPage = () => {

  const router = useRouter();

  const [form, setForm] = useState<LoginFormProps>({ email: '', password: '' });
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');



  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value, });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {

      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        credentials : 'include',
      });

      if (!res.ok) throw new Error("Something went wrong");
      setForm({ email: '', password: '' });
      setMessage('Successful login');


      setTimeout(() => {
        setLoading(false);
        router.push('/');
      }, 1500);

    } catch (error) {
      setMessage("Email and Password is wrong");
      setLoading(false);
    }

  }

  return (

    <div className="relative min-h-screen bg-gray-950 flex items-center justify-center p-4">
      {loading ? (< div className="flex flex-col items-center justify-center gap-3">
       <div className="w-10 h-10 border-4 border-zinc-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-400 text-sm">Logging in...</p>
      </div>) : (
        <div className="w-full max-w-md bg-zinc-900 p-8 md:p-10 rounded-xl shadow-2xl border border-zinc-700/50 transition-all duration-300 hover:shadow-zinc-800/50">

          <h1 className="text-3xl font-extrabold text-zinc-100 mb-2 text-center">
            Welcome Back
          </h1>
          <p className="text-zinc-400 mb-8 text-center text-sm">
            Sign in to access your dashboard.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-1">
                Email Address
              </label>
              <input
                name='email'
                value={form.email}
                onChange={handleChange}
                type="email"
                id="email"
                placeholder="Enter your email address"
                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition duration-150"
                required
                aria-label="Email Address"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="password" className="block text-sm font-medium text-zinc-300">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-medium text-zinc-400 hover:text-zinc-300 transition duration-150"
                  aria-label="Forgot Password"
                >
                  Forgot Password?
                </a>
              </div>
              <input
                name='password'
                value={form.password}
                onChange={handleChange}
                type="password"
                id="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition duration-150"
                required
                aria-label="Password"
              />
            </div>
            
            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2.5 bg-zinc-600 hover:bg-zinc-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-300 ease-in-out transform  focus:outline-none focus:ring-4 focus:ring-zinc-500 focus:ring-opacity-50"
              aria-label="Log In"
            >
              Log In
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-6 text-center text-sm text-zinc-400">
            Don't have an account?
            <Link href="/signup" className="font-medium text-zinc-400 hover:text-zinc-300 ml-1 transition duration-150">
              Sign Up
            </Link>
          </div>

        </div>
      )
      }
    </div >
  )

}


export default LoginPage;