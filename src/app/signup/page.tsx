'use client'

import { ChangeEvent, useState } from "react";
import Link from 'next/link';
import { useRouter } from "next/navigation";




const SignupPage = () => {

    const router = useRouter();

    const [form, setForm] = useState({ name: '', role: '', email: '', location: '', password: '', confirmPassword: '' });
    const [check, setCheck] = useState<boolean>(false);

    const [loading, setLoading] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value, });
    }

    const checkHandle = () => setCheck(prev => !prev);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        if (form.password !== form.confirmPassword) {
            setMessage('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const res = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
                credentials: 'include',
            });

            if (!res.ok) throw new Error("Something went wrong");

            setForm({ name: '', email: '', role: '', location: '', password: '', confirmPassword: '' });

            setTimeout(() => {
            router.push('/')
            }, 1500)

        } catch (error) {
            console.log(error + " Error in signup form");
            setMessage("Something went wrong");
        } finally {
            setLoading(false);
        };
    };



    return (
        <main className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
            {loading ? (<div className="w-10 h-10 border-4 border-zinc-600 border-t-transparent rounded-full animate-spin"></div>) : (
                <div className="w-full max-w-md bg-zinc-900 p-8 md:p-10 rounded-xl shadow-2xl border border-zinc-700/50 transition-all duration-300 hover:shadow-zinc-800/50">

                    <h1 className="text-3xl font-extrabold text-zinc-100 mb-2 text-center">
                        Create Account
                    </h1>
                    <p className="text-zinc-400 mb-8 text-center text-sm">
                        Join our community and start your journey.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Full Name Input */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-1">
                                Full Name
                            </label>
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                type="text"
                                id="name"
                                placeholder="Enter your full name"
                                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition duration-150"
                                required
                                aria-label="Full Name"
                            />
                        </div>

                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-1">
                                Role
                            </label>
                            <input
                                name="role"
                                value={form.role}
                                onChange={handleChange}
                                type="text"
                                id="role"
                                placeholder="Enter your Role"
                                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition duration-150"
                                required
                                aria-label="role"
                            />
                        </div>

                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-1">
                                Location
                            </label>
                            <input
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                type="text"
                                id="location"
                                placeholder="Enter your Role"
                                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition duration-150"
                                required
                                aria-label="location"
                            />
                        </div>

                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-1">
                                Email Address
                            </label>
                            <input
                                name="email"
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
                        {/* <div><Combobox/></div> */}
                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-zinc-300 mb-1">
                                Password
                            </label>
                            <input
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                type="password"
                                id="password"
                                placeholder="Minimum 8 characters"
                                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition duration-150"
                                required
                                aria-label="Password"
                            />
                        </div>

                        {/* Confirm Password Input */}
                        <div>
                            <label htmlFor="confirm-password" className="block text-sm font-medium text-zinc-300 mb-1">
                                Confirm Password
                            </label>
                            <input
                                name="confirmPassword"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                type="password"
                                id="confirm-password"
                                placeholder="Confirm your password"
                                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition duration-150"
                                required
                                aria-label="Confirm Password"
                            />
                        </div>
                        {form.confirmPassword !== form.password && <p className="text-red-500 text-sm mt-2">Password do not match</p>}
                        {/* Error Message */}
                        {message && <p className="text-red-500 text-sm mt-2">{message}</p>}

                        {/* Checkbox for Terms */}
                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input
                                    id="terms"
                                    type="checkbox"
                                    checked={check}
                                    onChange={checkHandle}
                                    className="w-4 h-4 text-zinc-500 bg-zinc-800 border-zinc-600 rounded focus:ring-zinc-500"
                                    aria-label="Agree to Terms"
                                />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="terms" className="font-light text-zinc-400 select-none">
                                    I agree to the
                                    <a href="#" className="font-medium text-zinc-400 hover:text-zinc-300 ml-1 underline transition duration-150">
                                        Terms and Conditions
                                    </a>
                                </label>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            disabled={!check || loading}
                            type="submit"
                            className={`w-full py-2.5 text-white font-semibold rounded-lg shadow-md transition duration-300 ease-in-out transform focus:outline-none focus:ring-4 focus:ring-zinc-500 focus:ring-opacity-50
                        ${!check || loading
                                    ? 'bg-zinc-700 opacity-60 cursor-not-allowed'
                                    : 'bg-zinc-600 hover:bg-zinc-500 hover:shadow-lg'
                                }`}
                            aria-label="Sign Up"
                        >
                            {loading ? 'Signing up...' : 'Sign Up Now'}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-zinc-400">
                        Already have an account?
                        <Link href="/login" className="font-medium text-zinc-400 hover:text-zinc-300 ml-1 transition duration-150">
                            Log in
                        </Link>
                    </div>

                </div>
            )}
        </main>
    );
};

export default SignupPage
