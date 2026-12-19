import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Linkedin, Send, X, CheckCircle2, MapPin, FileText } from 'lucide-react';
import { RedThreadCanvas } from './RedThreadCanvas';
import { AtmosphericParticles } from './AtmosphericParticles';
import { PROFILE } from '../data/portfolioData';

interface FinaleSectionProps {
  onOpenResume: () => void;
}

export const FinaleSection: React.FC<FinaleSectionProps> = ({ onOpenResume }) => {
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', message: '' });
      setContactOpen(false);
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[125vh] w-full flex-col items-center justify-center overflow-hidden bg-[#061229] py-28"
    >
      {/* Iconic Twilight Horizon with Twin Comet & Lakeside Town Lights */}
      <div className="absolute inset-0">
        <img
          src="./images/finale-twilight.jpg"
          alt="Twilight anime mountain ridge over shimmering lakeside town lights with twin comet splitting down the sky"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,16,38,0.28) 0%, rgba(10,20,44,0.22) 52%, rgba(5,10,22,0.74) 100%)',
          }}
        />
      </div>

      <AtmosphericParticles mode="stars" count={36} />
      <AtmosphericParticles mode="embers" count={14} />

      <div className="pointer-events-none absolute inset-0 z-10">
        <RedThreadCanvas variant="finale" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex max-w-3xl flex-col items-center px-6 text-center"
      >
        <p className="mb-4 text-[10.5px] font-medium tracking-[0.34em] text-sky-100/90 uppercase text-shadow-soft">
          約束 · 07 · The Destination
        </p>

        <h2 className="font-display text-shadow-cinematic text-5xl leading-[1.08] font-light text-white sm:text-7xl">
          Until Our Paths
          <br />
          <span className="italic text-[#ffccd7]">Cross Again.</span>
        </h2>

        <p className="text-shadow-soft mt-5 max-w-lg text-sm leading-relaxed text-white/88">
          Open to Desktop Support, IT Infrastructure, and IoT engineering opportunities. Let’s build reliable systems and meaningful technology together.
        </p>

        <p className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-wide text-sky-100/85 text-shadow-soft">
          <MapPin className="h-3.5 w-3.5 text-[#ff8fa3]" />
          {PROFILE.location} · {PROFILE.workLocation}
        </p>

        {/* Action Pills */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-[10.5px] font-semibold tracking-[0.2em] text-[#0c1d38] uppercase shadow-[0_0_28px_rgba(255,255,255,0.45)] transition hover:scale-[1.03] hover:bg-sky-50"
          >
            <Send className="h-3.5 w-3.5" />
            Send a Message
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#091429]/55 px-5 py-3 text-[10.5px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-md transition hover:border-white/70 hover:bg-[#091429]/80"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>

          <a
            href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#091429]/55 px-5 py-3 text-[10.5px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-md transition hover:border-white/70 hover:bg-[#091429]/80"
          >
            <Phone className="h-3.5 w-3.5" />
            {PROFILE.phone}
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#091429]/55 px-5 py-3 text-[10.5px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-md transition hover:border-white/70 hover:bg-[#091429]/80"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-full border border-[#ff8fa3]/65 bg-[#e03a58]/28 px-5 py-3 text-[10.5px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md transition hover:border-[#ffb3c2] hover:bg-[#e03a58]/52"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
        </div>

        <p className="mt-5 text-[11px] tracking-wide text-white/75 text-shadow-soft">
          {PROFILE.email} · Languages: English (IELTS Band 6.0) · Telugu (Native) · Hindi
        </p>
      </motion.div>

      <footer className="absolute right-0 bottom-5 left-0 z-20 flex justify-center px-6">
        <p className="text-[10px] tracking-[0.22em] text-white/60 uppercase">
          © 2026 {PROFILE.fullName} · Written in the Stars
        </p>
      </footer>

      {/* Contact Glass Modal */}
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setContactOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#060f20]/80 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-md rounded-3xl p-7"
            >
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label="Close contact dialog"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/75 transition hover:border-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-emerald-300" />
                  <h3 className="font-display mt-4 text-3xl text-white">
                    Message Sent
                  </h3>
                  <p className="mt-2 text-xs text-white/75">
                    Thank you for reaching out—Karthik will get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.24em] text-[#ff8fa3] uppercase">
                      Start a Conversation
                    </p>
                    <h3 className="font-display mt-1 text-3xl font-normal text-white">
                      Write to Karthik
                    </h3>
                    <p className="mt-1 text-[11px] text-white/65">
                      {PROFILE.email} · {PROFILE.phone}
                    </p>
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] tracking-[0.18em] text-white/65 uppercase">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/18 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#ff8fa3]/70 focus:bg-white/12"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] tracking-[0.18em] text-white/65 uppercase">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/18 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#ff8fa3]/70 focus:bg-white/12"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] tracking-[0.18em] text-white/65 uppercase">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about the role or project..."
                      className="w-full resize-none rounded-xl border border-white/18 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#ff8fa3]/70 focus:bg-white/12"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-white py-2.5 text-[10.5px] font-semibold tracking-[0.2em] text-[#0c1d38] uppercase shadow-[0_0_20px_rgba(255,255,255,0.3)] transition hover:bg-sky-50"
                  >
                    Send Through the Stars
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
