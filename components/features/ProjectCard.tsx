"use client";

// import Link from "next/link";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description?: string;
  slug: string;
  imageUrl?: string;
  href?: string;
  linkTo?: string;
}

export default function ProjectCard({ title, description, imageUrl, href }: ProjectCardProps) {
  return (
    <div className="group border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-4 transition-all hover:border-pink-300 dark:hover:border-pink-900 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md">
      {/* Photo Placeholder (Requirement 1: Match Mockup) */}
      <div className="w-full h-48 md:h-56 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-4 overflow-hidden relative border border-slate-100 dark:border-slate-700">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400 font-medium italic">
            Photo
          </div>
        )}
      </div>

      {/* Project Info */}
      <div className="space-y-2 px-1">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          {title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
          {description || "A brief description of the project and the technologies used."}
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="text-sm font-semibold text-pink-500">Details →</span>
          {href && (
            <a
              onClick={(event) => event.stopPropagation()}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors"
            >
              Live Demo →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}