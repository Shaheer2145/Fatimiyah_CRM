'use client';

import { useState } from 'react';

export default function NewsSubscribe({ eyebrow, title, description, actionLabel }) {
  const [submitted, setSubmitted] = useState(false);
  return <section className="bg-[#e7f0ff] px-5 py-14 text-center sm:px-8 sm:py-16 lg:py-20" aria-labelledby="subscribe-title">
    <div className="mx-auto max-w-4xl">
      {eyebrow && <span className="rounded-full bg-[#f4dfe2] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#d0474f]">{eyebrow}</span>}
      {title && <h2 id="subscribe-title" className="mt-5 text-2xl font-semibold leading-tight text-[#2b2b2b] sm:text-3xl lg:text-4xl">{title}</h2>}
      {description && <p className="mt-3 text-sm text-[#555] sm:text-base">{description}</p>}
      <form className="mx-auto mt-8 flex max-w-[680px] flex-col gap-3 sm:flex-row" onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
        <label htmlFor="news-email" className="sr-only">Enter your email address</label>
        <input id="news-email" name="email" type="email" required placeholder="Enter your email address" className="min-w-0 flex-1 rounded-full border border-[#e5e7eb] bg-white px-6 py-4 text-sm outline-none transition focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/20" />
        <button type="submit" className="cursor-pointer rounded-full border-0 bg-[#d0474f] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b83c45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]">{actionLabel || 'Subscribe Now'}</button>
      </form>
      <p role="status" className="mt-3 min-h-6 text-xs text-[#555]">{submitted ? 'Thanks for subscribing. You are on the list.' : '✓ No spam. Unsubscribe anytime.'}</p>
    </div>
  </section>;
}
