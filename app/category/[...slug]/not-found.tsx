import Link from "next/link";

export default function BlogCategoryNotFound() {
  return (
    <div className="py-8">
      <div className="border rounded-lg p-8 text-center max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-2">Category not found</h1>
        <p className="text-slate-600 mb-6">
          This category doesn&apos;t exist or the path is invalid.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/blog" className="text-sm text-pink-600 hover:underline">
            Back to Blog
          </Link>
          <Link href="/category/tech" className="text-sm text-blue-600 hover:underline">
            Browse Tech Category
          </Link>
        </div>
      </div>
    </div>
  );
}