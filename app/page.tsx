import ProjectCard from "@/components/features/ProjectCard";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-8 py-10">
        <div className="w-40 h-40 rounded-2xl border-4 border-pink-200 overflow-hidden relative">
          <Image
            src="/joy.jpg"
            alt="/Profile Picture"
            fill
            className="object-cover"
          />
        </div>
        <div className="space-y-2 text-center md:text-left">
          <h1 className="text-4xl font-bold">Mary Joy Inoc</h1>
          <p className="text-slate-500 max-w-md">
            BSIT 3B student showcasing modern web development projects and technical skills.
          </p>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Recent Project</h2>
          <Link href="/project" className="text-pink-500 text-sm border-2 border-pink-500 px-4 py-1 rounded-full">
            Click to view
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProjectCard 
            title="FCFS CPU Scheduling" 
            slug="fcfs-cpu-scheduling"
            linkTo="/project"
            description="A fully interactive FCFS CPU scheduling simulation with a process queue, Gantt chart output, and average waiting time calculations."
            imageUrl="/fcfs-cpu-scheduling.svg"
            href="https://joyos.vercel.app"
          />
          <ProjectCard 
            title="Personal Portfolio v2" 
            slug="portfolio-v2"
            linkTo="/project"
            description="Modern portfolio site with dark mode, animated components, reusable card design, and responsive breakpoints."
            imageUrl="/gown.jpg"
          />
          <ProjectCard 
            title="Blog CMS Prototype" 
            slug="blog-cms"
            linkTo="/project"
            description="Content creation platform for blog posts with image-upload demo and markdown rendering microservice."
            imageUrl="/dog.jpg"
          />
        </div>
      </section>

      {/* Footer Contact Me */}
      <section className="border-t pt-10 space-y-4">
        <h2 className="text-xl font-bold">Contact Me</h2>
        <div className="space-y-3 max-w-xs">
          <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border">📧 email:</div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border">facebook:</div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border">instagram:</div>
        </div>
      </section>
    </div>
  );
}