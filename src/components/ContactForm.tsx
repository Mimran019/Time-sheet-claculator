'use client';

import React, { useState } from 'react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'f8f72b4f-2b5a-48c5-8900-452e84b02e75',
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your message.');
      }

      setSubmitted(true);
    } catch {
      setError('We could not send your message. Please try again or email us directly.');
    }
  };

  return submitted ? (
    <div role="status" className="rounded-xl bg-[#E6F4F5] dark:bg-[#13333A] border border-[#0E7C86]/30 dark:border-[#2DD4BF]/30 p-5 text-[#0B2A4A] dark:text-white">
      <p className="font-bold">Thank you for your message.</p>
      <p className="text-sm mt-1">
        Your message has been sent successfully. We will review it as soon as possible.
      </p>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white border border-[#CBD5E1] p-5 space-y-4">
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
      {error && (
        <p role="alert" className="text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <button type="submit" className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#0B2A4A] text-white hover:bg-[#0E7C86] tap-target">
        Send Message
      </button>
    </form>
  );
}
