import ContactForm from "@/components/features/ContactForm";

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <h1 className="text-3xl font-bold text-pink-600">Contact Page</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Side: Get in Touch */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-center italic">Get in Touch</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border rounded-full">
              <span className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">📞</span>
              <span>Phone number:</span>
            </div>
            <div className="flex items-center gap-4 p-4 border rounded-full">
              <span className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">✉️</span>
              <span>Email:</span>
            </div>
            <div className="flex items-center gap-4 p-4 border rounded-full">
              <span className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">f</span>
              <span>Facebook:</span>
            </div>
          </div>
        </section>

        {/* Right Side: Message Me */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold italic">Message Me</h2>
          <div className="p-8 border-2 border-slate-100 dark:border-slate-800 rounded-3xl bg-slate-50/50 dark:bg-slate-900/50">
            <ContactForm />
          </div>
        </section>
      </div>
    </div>
  );
}