// components/features/ContactForm.tsx
"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Message sent by ${formData.name}!`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md border p-6 rounded-2xl">
      <input 
        type="text" 
        placeholder="Name"
        className="w-full p-2 border rounded-lg bg-transparent"
        onChange={(e) => setFormData({...formData, name: e.target.value})}
      />
      {/* Add other fields here */}
      <button type="submit" className="bg-pink-500 text-white px-6 py-2 rounded-full">
        Submit
      </button>
    </form>
  );
}