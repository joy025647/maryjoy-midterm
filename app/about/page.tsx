export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-10 space-y-12">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-pink-600">About Me</h1>
        <div className="p-8 border-2 border-slate-100 dark:border-slate-800 rounded-3xl bg-white/80 dark:bg-slate-900/60 shadow-sm">
          <h2 className="text-2xl font-semibold italic mb-3">My Personal Information</h2>
          <p className="text-slate-700 dark:text-slate-300">
            Hello! I am Joy, a passionate web developer and UI designer currently studying at BSIT 3B.
            I specialize in creating clean, responsive, and modern applications using Next.js and Tailwind CSS.
            I enjoy turning wireframes and rough ideas into polished, interactive web experiences.
          </p>
          <ul className="mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-300">
            <li><strong>Name:</strong> Mary Joy</li>
            <li><strong>Program:</strong> Bachelor of Science in Information Technology</li>
            <li><strong>Year:</strong> 3rd year</li>
            <li><strong>Interests:</strong> front-end development, animation, accessibility</li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <div className="p-8 border-2 border-slate-100 dark:border-slate-800 rounded-3xl bg-white/80 dark:bg-slate-900/60 shadow-sm">
          <h2 className="text-2xl font-semibold italic mb-3">Skills & Characteristics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700 dark:text-slate-300">
            <div className="space-y-2">
              <p>• HTML5 & CSS3</p>
              <p>• JavaScript (ES6+)</p>
              <p>• React / Next.js</p>
            </div>
            <div className="space-y-2">
              <p>• Tailwind CSS</p>
              <p>• UX-friendly design</p>
              <p>• Team collaboration and clear communication</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            I am a dedicated learner who values consistency, attention to detail, and a growth mindset.
            I bring energy and reliability to project work and I am always ready to adapt new tools.
          </p>
        </div>
      </section>
    </div>
  );
}