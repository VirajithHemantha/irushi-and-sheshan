"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Send } from "lucide-react";
import { useState } from "react";
import { C, F, invitation as inv } from "../data";
import { sendToSheet } from "../lib/sheets";
import { Reveal, SectionTitle } from "./ui";

const label = "text-[0.68rem] uppercase tracking-[0.18em]";
const border = "1px solid rgba(194, 154, 78, 0.45)";
const MAX = 600;

/** Collects wishes for the couple. Wishes go to Google Sheets only — they are never shown on the site. */
export default function Wishes({ guest }: { guest?: string }) {
  const [name, setName] = useState(guest ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!message.trim()) return setError("Please write a few words for the couple.");
    setError("");
    setSending(true);
    try {
      await sendToSheet({ type: "wish", name: name.trim(), message: message.trim(), invitedAs: guest });
      setSent(true);
    } catch (err) {
      console.error(err);
      setError("Sorry, we couldn't send your wish. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="wishes" className="mx-auto max-w-6xl px-6 py-16 sm:px-7 sm:py-24">
      <SectionTitle eyebrow="Leave a note" first="YOUR" accent="WISHES" />
      <Reveal className="mx-auto -mt-6 max-w-xl text-center">
        <p className="mx-auto mb-8 max-w-[44ch]" style={{ color: C.muted }}>
          Share a blessing, a memory or a few kind words for {inv.bride} &amp; {inv.groom}. Your message will be delivered privately to the couple.
        </p>
        <form
          onSubmit={submit}
          className="rounded-[28px] px-6 py-9 text-left sm:px-10"
          style={{ background: C.card, border: "1px solid rgba(194, 154, 78, 0.35)", boxShadow: "0 30px 60px -40px rgba(120,60,40,0.4)" }}
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-3 py-6 text-center">
                <Heart className="h-9 w-9 fill-current" style={{ color: C.gold }} aria-hidden />
                <p style={{ fontFamily: F.script, color: C.primary, fontSize: "2.2rem", lineHeight: 1 }}>Thank you</p>
                <p style={{ color: C.muted }}>Your wishes have been sent to {inv.bride} &amp; {inv.groom} with love.</p>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0 }}>
                <div className="mb-5 flex flex-col gap-1.5">
                  <label htmlFor="wish-name" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                    Your name
                  </label>
                  <input
                    id="wish-name"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 focus:outline-none"
                    style={{ fontFamily: F.body, background: C.bg, border, borderRadius: 10, color: C.ink }}
                  />
                </div>
                <div className="mb-5 flex flex-col gap-1.5">
                  <label htmlFor="wish-message" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                    Your wishes
                  </label>
                  <textarea
                    id="wish-message"
                    required
                    rows={5}
                    maxLength={MAX}
                    placeholder="Write your wishes for the couple..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none px-4 py-3 focus:outline-none"
                    style={{ fontFamily: F.body, background: C.bg, border, borderRadius: 10, color: C.ink }}
                  />
                  <span className="self-end text-xs" style={{ fontFamily: F.sans, color: C.muted }}>
                    {message.length}/{MAX}
                  </span>
                </div>

                {error && (
                  <p className="mb-4 text-center text-sm" style={{ color: "#a0453a" }} role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[0.8rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:cursor-wait disabled:opacity-70"
                  style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#C47D64,#9C5A45)", color: C.cream, boxShadow: "0 14px 30px -12px rgba(138,75,57,0.55)" }}
                >
                  <Send className="h-3.5 w-3.5" aria-hidden />
                  {sending ? "Sending..." : "Send your wishes"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </Reveal>
    </section>
  );
}
