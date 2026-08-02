import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | Ayush Devani",
  description: "Articles on AI Architecture, LangGraph workflows, and high-performance Web Engineering.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-8">
      <div className="text-center space-y-4 max-w-md">
        <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">
          INSIGHTS &amp; WRITING
        </span>
        <h1 className="text-4xl font-bold tracking-tight">Blog Coming Soon</h1>
        <p className="text-on-surface-variant text-sm">
          Preparing articles on Multi-Agent RAG architectures, LangGraph production patterns, and enterprise system design.
        </p>
        <Link
          href="/"
          className="inline-block mt-6 px-6 py-3 bg-primary text-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-secondary transition-all"
        >
          ← RETURN HOME
        </Link>
      </div>
    </div>
  );
}
