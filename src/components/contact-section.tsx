import { useState, type FormEvent } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactApiResponse {
  success?: boolean;
  notificationsSent?: boolean;
  error?: string;
}

const initialForm = { name: "", email: "", subject: "", message: "" };

export function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "We couldn't send your message. Please try again.");
      }

      setForm(initialForm);
      setFeedback({
        kind: "success",
        message: result.notificationsSent
          ? "Thank you — your message has been sent. We’ll be in touch soon."
          : "Your message was received. For the quickest response, email info@prokagno.co.in.",
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        message: error instanceof Error ? error.message : "We couldn't send your message. Please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="site-section bg-secondary/55" id="contact">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">Let’s work together</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Get in touch</h2>
          <div className="site-rule" />
          <p className="mt-5 leading-7 text-muted-foreground">
            Have questions or want to collaborate? Send our team a message and we’ll respond as soon as possible.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="site-card">
            <iframe
              className="site-map-frame"
              title="Map to KanProkagno Innovation in Mangalagiri"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=17-2-40%2C%20Chinakakani%2C%20Mangalagiri%2C%20Guntur%2C%20Andhra%20Pradesh%20522503&output=embed"
            />
            <div className="space-y-5 p-6 sm:p-8">
              <h3 className="text-xl font-semibold">Contact information</h3>
              <div className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                <MapPin className="mt-0.5 shrink-0 text-brand-green" size={18} aria-hidden="true" />
                <span>17-2-40, Chinakakani, Mangalagiri, Guntur, Andhra Pradesh 522503</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <Mail className="mt-0.5 shrink-0 text-brand-green" size={18} aria-hidden="true" />
                <div className="grid gap-1">
                  <a className="hover:text-foreground" href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>
                  <a className="hover:text-foreground" href="mailto:kanprokagno@gmail.com">kanprokagno@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <Phone className="mt-0.5 shrink-0 text-brand-green" size={18} aria-hidden="true" />
                <a className="hover:text-foreground" href="tel:+918985930500">+91 89859 30500</a>
              </div>
            </div>
          </div>

          <form className="site-card space-y-5 p-6 sm:p-8" onSubmit={handleSubmit}>
            <div>
              <h3 className="text-xl font-semibold">Send a message</h3>
              <p className="mt-2 text-sm text-muted-foreground">Fields marked with * are required.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium" htmlFor="contact-name">
                Name <span className="text-brand-orange">*</span>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  required
                  value={form.name}
                  className="site-form-field"
                  placeholder="Your name"
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                />
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="contact-email">
                Email <span className="text-brand-orange">*</span>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={form.email}
                  className="site-form-field"
                  placeholder="you@example.com"
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-medium" htmlFor="contact-subject">
              Subject
              <Input
                id="contact-subject"
                name="subject"
                maxLength={160}
                value={form.subject}
                className="site-form-field"
                placeholder="How can we help?"
                onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))}
              />
            </label>

            <label className="grid gap-2 text-sm font-medium" htmlFor="contact-message">
              Message <span className="text-brand-orange">*</span>
              <Textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={5000}
                required
                value={form.message}
                className="site-form-field resize-y"
                placeholder="Tell us a little about what you need."
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
              />
            </label>

            {feedback ? (
              <p className={feedback.kind === "success" ? "text-sm text-brand-green" : "text-sm text-destructive"} role="status" aria-live="polite">
                {feedback.message}
              </p>
            ) : null}

            <Button className="w-full sm:w-auto" type="submit" size="lg" disabled={sending}>
              {sending ? "Sending…" : "Send message"}
              <ArrowRight aria-hidden="true" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}