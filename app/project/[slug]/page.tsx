import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const projectList = [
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

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = projectList.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="max-w-4xl mx-auto py-10 px-4 md:px-0">
      <Link href="/project" className="text-sm text-pink-500 hover:text-pink-600 mb-6 inline-block">
        ← Back to Projects
      </Link>

      <section className="relative h-[70vh] max-h-[720px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg">
        <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute bottom-5 left-5 text-white space-y-1">
          <h1 className="text-2xl md:text-4xl font-bold drop-shadow-lg">{project.title}</h1>
          <p className="text-sm md:text-base drop-shadow-lg">Click back to view other projects.</p>
        </div>
      </section>
    </main>
  );
}
