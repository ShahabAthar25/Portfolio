"use client"

import { useState, useEffect } from "react"
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import PROJECTS from "@/data/projects.json"

import ProjectsGrid from "@/components/ProjectsGrid";
import { Project } from "@/lib/types/projects";

const CATEGORIES = ["Automation", "AI", "Webdev", "Backend", "Linux", "Programming Language"];
const ALL_PROJECTS = PROJECTS as Project[] // Resolves type error
const ALL_CATEGORIES = ["All", ...CATEGORIES.filter((cat) => ALL_PROJECTS.some((p) => p.tags.includes(cat)))];

export default function AllProjects() {
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const filtered: Project[] = ALL_PROJECTS.filter(
    (project) => activeFilter === "All" || project.tags.includes(activeFilter)
  );

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/96 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group font-mono"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to portfolio
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold hover:text-accent transition-colors font-display">
            Rai Shahab Athar
          </Link>
        </div>
      </header>

      <div className="pt-24 pb-24">
        {/* Header */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between border-b border-border pb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-5 font-mono">
                Portfolio · 2023–2024
              </p>
              <h1
                className="font-extrabold leading-[0.88] tracking-tight font-display"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
              >
                All Work
              </h1>
            </div>
            <div className="text-right pb-1">
              <div
                className="font-extrabold leading-none tabular-nums transition-all duration-300 font-display"
                style={{ fontSize: "clamp(3rem, 6vw, 5rem)", color: "var(--accent)" }}
              >
                {String(filtered.length).padStart(2, "0")}
              </div>
              <p className="text-xs text-muted-foreground mt-1 font-mono">
                {filtered.length === 1 ? "project" : "projects"}
              </p>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="border-b border-border sticky top-[57px] z-40 bg-background/96 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground mr-1 shrink-0 font-mono">
              Filter:
            </span>
            {ALL_CATEGORIES.map((cat) => {
              const count = cat === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.tags.includes(cat)).length;
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs transition-all duration-150 font-mono"
                  style={{
                    background: isActive ? "var(--accent)" : "transparent",
                    color: isActive ? "var(--accent-foreground)" : "var(--muted-foreground)",
                    border: `1px solid ${isActive ? "var(--accent)" : "var(--border)"}`,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)";
                  }}
                >
                  {cat}
                  <span
                    className="text-[10px] tabular-nums leading-none px-1 py-0.5"
                    style={{
                      background: isActive ? "rgba(0,0,0,0.15)" : "var(--secondary)",
                      color: isActive ? "var(--accent-foreground)" : "var(--muted-foreground)",
                      borderRadius: "2px",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10">
          <ProjectsGrid projects={filtered} from="projects" />
        </div>
      </div>

      <footer className="border-t border-border px-6 py-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-xs text-muted-foreground font-mono">
          <span>© 2024 Ryo Tanaka</span>
          <button className="hover:text-foreground transition-colors">
            ← Back to portfolio
          </button>
        </div>
      </footer>

      <style>{`html { scroll-behavior: smooth; } ::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
}
