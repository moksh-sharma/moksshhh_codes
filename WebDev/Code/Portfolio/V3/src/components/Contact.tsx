import { FormEvent, useState } from "react";
import "./styles/Contact.css";

type FormStatus = "idle" | "sending" | "success" | "error" | "error-local";

const Contact = () => {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      setStatus("error-local");
      return;
    }
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);
    const body = new URLSearchParams(formData as never).toString();
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (res.ok) {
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
    <div className="contact-section section-container" id="contact">
      <h3 className="contact-heading">Let&apos;s Connect</h3>
      <p className="contact-lead">
        Have a project in mind or want to say hi? Drop a message and I&apos;ll
        get back to you.
      </p>

      <form
        name="contact"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form-name" value="contact" />
        <input type="hidden" name="subject" value="New lead from Contact Form" />
        <p className="contact-hidden">
          <label>
            Don&apos;t fill this out: <input name="bot-field" />
          </label>
        </p>

        <label className="contact-label">
          Name
          <input
            name="name"
            type="text"
            placeholder="Your name"
            required
            autoComplete="name"
          />
        </label>

        <label className="contact-label">
          Email
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
        </label>

        <label className="contact-label">
          Message
          <textarea
            name="message"
            placeholder="What's on your mind?"
            required
            rows={5}
          />
        </label>

        <button
          type="submit"
          className="contact-submit"
          disabled={status === "sending"}
          data-cursor="disable"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </form>

      {status === "success" && (
        <p className="contact-feedback contact-success">
          Thanks! Your message has been sent.
        </p>
      )}
      {status === "error" && (
        <p className="contact-feedback contact-error">
          Something went wrong. Please try again.
        </p>
      )}
      {status === "error-local" && (
        <p className="contact-feedback contact-error">
          This form only works when the site is deployed to Netlify. Deploy and
          try again from your live URL.
        </p>
      )}
    </div>
  );
};

export default Contact;
