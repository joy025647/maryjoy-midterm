import Link from "next/link";

export default function CategoryPage({ params }: { params: { slug: string[] } }) {
  const category = params.slug.join("/");

  // TODO: replace this with dynamic query from posts by category
  const mockPosts = [
    {
      title: "In-depth Sinulog Fashion",
      summary: "How sinulog gowns are made for competition and parade.",
      href: "/blog/sinulog-fashion",
    },
    {
      title: "Festival Design Systems",
      summary: "UX and UI inspiration from festival costumes for modern sites.",
      href: "/blog/festival-design",
    },
  ];

  return (
    <main className="max-w-4xl mx-auto py-10 px-4 space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-slate-500">Category</p>
        <h1 className="text-4xl font-bold text-pink-600">{category || "Untitled"}</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Articles and posts grouped by the selected category. If no posts are found, you can add new content in this category or go back to the blog overview.
        </p>
      </header>

      {mockPosts.length > 0 ? (
        <ul className="space-y-4">
          {mockPosts.map((post) => (
            <li key={post.href} className="border p-4 rounded-xl hover:shadow-md transition">
              <Link href={post.href} className="text-xl font-semibold text-slate-900 dark:text-white">
                {post.title}
              </Link>
              <p className="text-sm text-slate-500 mt-1">{post.summary}</p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="p-6 rounded-xl border border-dashed text-center text-slate-500">
          No posts found in this category yet.
        </div>
      )}

      <div>
        <Link href="/blog" className="text-pink-600 hover:underline">
          ← Back to all posts
        </Link>
      </div>
    </main>
  );
}
