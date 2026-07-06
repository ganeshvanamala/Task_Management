import Link from "next/link";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: "20px" }}>
      <Navbar />
      
      <main className="flex flex-col items-center justify-center text-center" style={{ minHeight: "70vh", padding: "0 20px" }}>
        <h1 style={{ fontSize: "4rem", marginBottom: "20px", background: "linear-gradient(to right, var(--primary), var(--accent))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Master Your Workflow
        </h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "600px", opacity: 0.8, marginBottom: "40px", lineHeight: "1.6" }}>
          The premium task management solution for individuals and teams. 
          Stay organized, focused, and achieve your goals with beautiful, intuitive design.
        </p>
        
        <div className="flex gap-4">
          <Link href="/register" className="btn btn-primary" style={{ padding: "14px 28px", fontSize: "1.1rem" }}>
            Get Started Free
          </Link>
          <Link href="/login" className="btn btn-outline" style={{ padding: "14px 28px", fontSize: "1.1rem" }}>
            Sign In
          </Link>
        </div>

        <div className="glass-panel animate-fade-in" style={{ marginTop: "60px", padding: "40px", width: "100%", maxWidth: "900px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "30px" }}>
          <div className="flex-col items-center gap-2">
            <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "rgba(59, 130, 246, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", color: "var(--primary)" }}>🚀</div>
            <h3>Lightning Fast</h3>
            <p style={{ opacity: 0.7, fontSize: "0.9rem" }}>Optimized for performance so you never lose your train of thought.</p>
          </div>
          <div className="flex-col items-center gap-2">
            <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "rgba(139, 92, 246, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", color: "var(--accent)" }}>🎨</div>
            <h3>Beautiful UX</h3>
            <p style={{ opacity: 0.7, fontSize: "0.9rem" }}>Glassmorphism and dynamic animations for a delightful experience.</p>
          </div>
          <div className="flex-col items-center gap-2">
            <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "rgba(34, 197, 94, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", color: "var(--success)" }}>🔒</div>
            <h3>Secure</h3>
            <p style={{ opacity: 0.7, fontSize: "0.9rem" }}>Your data is encrypted and securely stored.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
