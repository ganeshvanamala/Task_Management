"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        router.push("/login");
      } else {
        const data = await res.json();
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: "20px" }}>
      <Navbar />
      <main className="flex justify-center items-center" style={{ minHeight: "70vh" }}>
        <div className="glass-panel animate-fade-in" style={{ width: "100%", maxWidth: "400px", padding: "40px" }}>
          <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "2rem" }}>Create Account</h2>
          
          {error && (
            <div style={{ padding: "12px", background: "rgba(239, 68, 68, 0.1)", color: "var(--danger)", borderRadius: "8px", marginBottom: "20px", textAlign: "center" }}>
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="flex-col gap-4">
            <div className="flex-col gap-2">
              <label htmlFor="name">Name</label>
              <input 
                id="name" 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
                placeholder="John Doe"
              />
            </div>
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
                minLength={6}
              />
            </div>
            <button type="submit" className="btn btn-primary w-full" style={{ marginTop: "10px", padding: "12px" }} disabled={loading}>
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </form>
          
          <p style={{ textAlign: "center", marginTop: "20px", opacity: 0.8, fontSize: "0.9rem" }}>
            Already have an account? <Link href="/login" style={{ color: "var(--primary)" }}>Sign in</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
