"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="glass-panel" style={{ padding: "16px 24px", marginBottom: "32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Link href="/" className="text-2xl font-bold" style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
        TaskFlow
      </Link>
      
      <div className="flex items-center gap-4">
        {session ? (
          <>
            <span style={{ opacity: 0.8 }}>Hello, {session.user.name || session.user.email}</span>
            <Link href="/dashboard" className="btn btn-primary">Dashboard</Link>
            <button onClick={() => signOut()} className="btn btn-outline btn-danger">Sign Out</button>
          </>
        ) : (
          <>
            <Link href="/login" className="btn btn-outline">Login</Link>
            <Link href="/register" className="btn btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
