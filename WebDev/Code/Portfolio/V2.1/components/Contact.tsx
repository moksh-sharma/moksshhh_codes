"use client";

import { useState } from "react";
import Image from "next/image";

const FORM_ENDPOINT = "/__forms.html";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    const isLocal = typeof window !== "undefined" && /localhost|127\.0\.0\.1/.test(window.location.origin);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(
          Object.fromEntries([...formData.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>
        ).toString(),
        redirect: "follow",
      });
      // Netlify may return 200 or 302; treat 2xx and 3xx as success
      const ok = response.ok || (response.status >= 200 && response.status < 400);
      if (ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 py-16 sm:py-24" id="contactms">
      <h2 className="heading-effect font-spartan text-4xl sm:text-5xl md:text-6xl text-center mb-4">
        Let&apos;s Connect
      </h2>
      <p className="text-center text-[#e9d5ff]/90 text-sm sm:text-base max-w-xl mx-auto mb-12 sm:mb-16 leading-relaxed">
        Have a project in mind or want to say hi? Drop a message and I&apos;ll get back to you.
      </p>

      <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 lg:gap-14 max-w-5xl mx-auto">
        <div className="w-full max-w-sm lg:max-w-md shrink-0">
          <Image
            src="/assets/images/contact-me.svg"
            alt="Contact"
            width={500}
            height={400}
            className="w-full h-auto"
            unoptimized
          />
        </div>

        <article className="w-full rounded-2xl border border-[#222] bg-[#111] p-6 sm:p-8 hover:border-[#333] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_16px_32px_-8px_rgba(0,0,0,0.4)] transition-all duration-300 flex-1 max-w-lg">
          <div className="w-10 h-0.5 rounded-full mb-6 bg-[#a855f7]" aria-hidden />

          <form
            name="contact"
            method="POST"
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="subject" value="New lead from Contact Form" />

            <div>
              <label htmlFor="name" className="block mb-1.5 text-sm font-medium text-[#e9d5ff]">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                required
                className="w-full rounded-lg border border-[#333] bg-[#0a0a0a] px-4 py-3 min-h-[44px] text-sm text-white placeholder-[#555] outline-none transition-colors focus:border-[#a855f7] focus:ring-2 focus:ring-[#a855f7]/20"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-1.5 text-sm font-medium text-[#e9d5ff]">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-lg border border-[#333] bg-[#0a0a0a] px-4 py-3 min-h-[44px] text-sm text-white placeholder-[#555] outline-none transition-colors focus:border-[#a855f7] focus:ring-2 focus:ring-[#a855f7]/20"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-1.5 text-sm font-medium text-[#e9d5ff]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="What's on your mind?"
                required
                className="w-full rounded-lg border border-[#333] bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#555] outline-none transition-colors focus:border-[#a855f7] focus:ring-2 focus:ring-[#a855f7]/20 resize-y min-h-[120px]"
              />
            </div>

            {status === "success" && (
              <p className="text-sm text-[#86efac]" role="alert">
                Thanks! Your message has been sent.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-[#fca5a5]" role="alert">
                {typeof window !== "undefined" && /localhost|127\.0\.0\.1/.test(window.location.origin)
                  ? "This form only works when the site is deployed to Netlify. Deploy and try again from your live URL."
                  : "Something went wrong. Please try again."}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-lg bg-[#a855f7] px-4 py-3 min-h-[48px] text-sm font-semibold text-white transition-all duration-200 hover:bg-[#9333ea] hover:shadow-[0_0_20px_-4px_rgba(168,85,247,0.4)] active:bg-[#7e22ce] focus:outline-none focus:ring-2 focus:ring-[#a855f7] focus:ring-offset-2 focus:ring-offset-[#0a0a0a] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}
