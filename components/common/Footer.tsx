import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand/Name from your sketch */}
          <div className="text-center md:text-left">
            <h2 className="text-lg font-bold text-pink-500 tracking-tighter">MYPORTFOLIO</h2>
            <p className="text-xs text-slate-500 mt-1">© {currentYear} Mary Joy Inoc. All rights reserved.</p>
          </div>

          {/* Quick Links */}
          <nav>
            <ul className="flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
              <li><Link href="/" className="hover:text-pink-500 transition-colors">Home</Link></li>
              <li><Link href="/project" className="hover:text-pink-500 transition-colors">Project</Link></li>
              <li><Link href="/blog" className="hover:text-pink-500 transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-pink-500 transition-colors">Contact</Link></li>
            </ul>
          </nav>

          {/* Social Icons Placeholder (Requirement 1: Visual match) */}
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs hover:bg-pink-100 transition-colors cursor-pointer">f</div>
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs hover:bg-pink-100 transition-colors cursor-pointer">ig</div>
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs hover:bg-pink-100 transition-colors cursor-pointer">in</div>
          </div>
        </div>
        
        {/* Requirement 1: Match "Click to view" placeholder style */}
        <div className="mt-8 pt-8 border-t border-slate-50 dark:border-slate-900 text-center">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest italic">
            Midterm Examination • IT Elective 2
          </p>
        </div>
      </div>
    </footer>
  );
}