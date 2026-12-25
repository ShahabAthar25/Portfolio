import Link from "next/link"
import { ArrowUpRight } from "lucide-react";

import ProjectsGrid from "@/components/ProjectsGrid";

import PROJECTS from "@/data/projects.json";

import { Project } from "@/lib/types/projects";

const FEATURED_PROJECTS = (PROJECTS as Project[]).filter((p) => p.featured);

export default function Projects() {
  return (
    <div className="my-10 px-6 py-24" id="work">
      <div className="max-w-6xl mx-auto px-6 mb-10">
        <p className="text-xs uppercase tracking-widest text-foreground mb-5 font-mono">
          Portfolio · 2025–2026
        </p>
        <h1 className="font-extrabold leading-[0.88] tracking-tight font-display" style={{
          fontSize: "clamp(3.5rem, 8vw, 7rem)",
        }}>
          Selected Work
        </h1>
      </div>

      <ProjectsGrid projects={FEATURED_PROJECTS} className="mt-10" from="home" />

      {/* View all link */}
      <div className="border-t border-border max-w-6xl mx-auto px-6 py-7 flex items-center justify-between">
        <span className="text-xs text-muted-foreground font-mono">
          {FEATURED_PROJECTS.length} projects
        </span>
        <Link
          href="/projects"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group font-mono"
        >
          View all projects
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
