"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/features/ProjectCard";

export default function ProjectPage() {
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const allProjects = [
      {
        id: "1",
        title: "FCFS CPU Scheduling",
        slug: "fcfs-cpu-scheduling",
        description:
          "A fully interactive FCFS CPU scheduling simulation with a process queue, Gantt chart output, and average waiting time calculations.",
        imageUrl: "/fcfs-cpu-scheduling.svg",
        href: "https://joyos.vercel.app",
      },
      {
        id: "2",
        title: "Personal Portfolio v2",
        slug: "portfolio-v2",
        description:
          "Modern portfolio site with dark mode, animated components, reusable card design, and responsive breakpoints.",
        imageUrl: "/gown.jpg",
      },
      {
        id: "3",
        title: "Blog CMS Prototype",
        slug: "blog-cms",
        description:
          "Content creation platform for blog posts with image-upload demo and markdown rendering microservice.",
        imageUrl: "/dog.jpg",

      },
      {
        id: "4",
        title: "Contact UI Kit",
        slug: "contact-ui-kit",
        description:
          "Reusable contact form components, validation hooks, and theme-aware form animations for use across apps.",
        imageUrl: "/images.jpg",
      },
    ];

    const lower = query.toLowerCase();
    return allProjects.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        (p.description && p.description.toLowerCase().includes(lower)) ||
        p.slug.toLowerCase().includes(lower)
    );
  }, [query]);

  return (
    <div className="space-y-8 py-8 px-4 md:px-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-pink-600">My Portfolio</h1>
        <div className="relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search projects by title or description"
            className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-full text-sm w-72 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
          <span className="absolute left-3 top-2.5 opacity-40">🔍</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((p) => (
            <ProjectCard
              key={p.id}
              title={p.title}
              slug={p.slug}
              description={p.description}
              imageUrl={p.imageUrl}
            />
          ))
        ) : (
          <div className="col-span-full p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">
            No projects match {"'"}{query}{"'"}. Try another keyword.
          </div>
        )}
      </div>
    </div>
  );
}