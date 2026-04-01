import Link from "next/link";
import { BlogPost } from "@/constants/blog";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/common/Section";

interface BlogPostContentProps {
  post: BlogPost;
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  return (
    <Section className="py-12">
      <Link
        href="/blog"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Blog
      </Link>

      <article className="space-y-6 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-shadow bg-white dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {post.category.map((cat) => (
            <Badge key={cat} variant="outline" className="capitalize">
              {cat}
            </Badge>
          ))}
        </div>

        <header>
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-slate-900 dark:text-white">
            {post.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">{post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
        </header>

        <section className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
          <p className="text-lg text-primary dark:text-primary/80 mb-0">{post.excerpt}</p>
        </section>

        <section className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed">
          {post.content}
        </section>

        <footer className="mt-8 p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
          <p className="text-sm font-mono text-muted-foreground mb-2">
            Route Strategy: <span className="text-primary">[slug]</span>
          </p>
          <p className="text-xs text-muted-foreground">
            This matches an exact segment; slug = &quote;{post.slug}&quote;.
          </p>
        </footer>
      </article>
    </Section>
  );
}