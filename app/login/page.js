"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password
    });

    if (res?.error) {
      setError("Invalid email or password");
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="container" style={{ paddingTop: "20px" }}>
      <Navbar />
      <main className="flex justify-center items-center" style={{ minHeight: "70vh" }}>
        <div className="glass-panel animate-fade-in" style={{ width: "100%", maxWidth: "400px", padding: "40px" }}>
          <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "2rem" }}>Welcome Back</h2>
          
          {error && (
            <div style={{ padding: "12px", background: "rgba(239, 68, 68, 0.1)", color: "var(--danger)", borderRadius: "8px", marginBottom: "20px", textAlign: "center" }}>
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="flex-col gap-4">
            <div className="flex-col gap-2">
              <label htmlFor="email">Email</label>
              <input 
                id="email" 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                placeholder="you@example.com"
              />
            </div>
            <div className="flex-col gap-2">
              <label htmlFor="password">Password</label>
              <input 
                id="password" 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                placeholder="••••••••"
              />
            </div>
            <button type="submit" className="btn btn-primary w-full" style={{ marginTop: "10px", padding: "12px" }}>
              Sign In
            </button>
          </form>
          
          <p style={{ textAlign: "center", marginTop: "20px", opacity: 0.8, fontSize: "0.9rem" }}>
            Don't have an account? <Link href="/register" style={{ color: "var(--primary)" }}>Sign up</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
