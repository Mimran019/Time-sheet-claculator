'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // basic spam protection
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569]">
        <ol className="flex items-center gap-1.5">
          <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[#0B2A4A]">Contact</li>
        </ol>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">Contact Us</h1>
      <p className="text-[#334155]">
        Found a bug, rounding question, or broken link? Send a message to the TimeSheet Calculator Team below.
      </p>

      {submitted ? (
        <div role="status" className="rounded-xl bg-[#E6F4F5] dark:bg-[#13333A] border border-[#0E7C86]/30 dark:border-[#2DD4BF]/30 p-5 text-[#0B2A4A] dark:text-white">
          <p className="font-bold">Thank you for your message.</p>
          <p className="text-sm mt-1">
            We have recorded your inquiry locally in this session. For urgent site feedback, please verify your owner contact email configuration in deployment settings.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="rounded-2xl bg-white border border-[#CBD5E1] p-5 space-y-4">
          {/* Honeypot field for spam protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="c-website">Website</label>
            <input id="c-website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </div>

          <div>
            <label htmlFor="c-name" className="block text-xs font-semibold text-[#334155] mb-1">Name</label>
            <input id="c-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
          </div>
          <div>
            <label htmlFor="c-email" className="block text-xs font-semibold text-[#334155] mb-1">Email</label>
            <input id="c-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
          </div>
          <div>
            <label htmlFor="c-msg" className="block text-xs font-semibold text-[#334155] mb-1">Message</label>
            <textarea id="c-msg" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} className="w-full p-3 rounded-lg border border-[#CBD5E1]" />
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#0B2A4A] text-white hover:bg-[#0E7C86] tap-target">
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}
