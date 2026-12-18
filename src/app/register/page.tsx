"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert("Demo registration only. Authentication is not connected yet.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-16">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <Link href="/" className="text-2xl font-bold">
          NOVA<span className="text-blue-600">.</span>
        </Link>

        <h1 className="mt-8 text-3xl font-bold">Create account</h1>
        <p className="mt-2 text-gray-500">Join NOVA STORE today.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">Full name</label>
            <input id="name" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border px-4 py-3" />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border px-4 py-3" />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label>
            <input id="password" type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border px-4 py-3" />
          </div>

          <button type="submit" className="w-full rounded-full bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-blue-600">Sign in</Link>
        </p>
      </div>
    </main>
  );
}