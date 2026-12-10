"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Link2, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { C, F, invitation as inv } from "../data";
import { displayName, guestLink, invitationMessage, PREFIXES, type Prefix } from "../lib/guest";

type Generated = { prefix: Prefix; name: string; display: string; link: string; message: string };

const field = "w-full rounded-[10px] px-4 py-3 focus:outline-none focus-visible:ring-2";
const fieldStyle = {
  fontFamily: F.body,
  fontSize: 17,
  background: C.bg,
  border: "1px solid rgba(194, 154, 78, 0.45)",
  color: C.ink,
  ["--tw-ring-color" as string]: "rgba(194, 154, 78, 0.55)",
};
const labelCls = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.18em]";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export default function AdminClient() {
  const [prefix, setPrefix] = useState<Prefix>("Mr.");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [gen, setGen] = useState<Generated | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const flash = (msg: string) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  };

  const generate = (e: React.FormEvent) => {
    e.preventDefault();
    const display = displayName(prefix, name);
    if (!display || !/\p{L}/u.test(display)) {
      setError("Please enter the guest's name.");
      return;
    }
    setError("");
    const link = guestLink(window.location.origin, display);
    setGen({ prefix, name, display, link, message: invitationMessage(display, link, inv.groom, inv.bride) });
  };

  const copy = async (text: string, msg: string) => {
    flash((await copyText(text)) ? msg : "Copy failed — please copy manually");
  };

  const stale = gen !== null && (gen.prefix !== prefix || gen.name !== name);

  return (
    <main className="min-h-screen w-full px-5 py-10 sm:py-16" style={{ background: `linear-gradient(180deg, ${C.cream}, ${C.bg})`, color: C.ink, fontFamily: F.body }}>
      <div className="mx-auto max-w-xl">
        <header className="mb-8 text-center">
          <span className="block text-[0.7rem] uppercase tracking-[0.34em]" style={{ fontFamily: F.sans, color: C.gold }}>
            Admin
          </span>
          <h1 className="mt-2" style={{ fontFamily: F.deco, color: C.primary, fontSize: "clamp(1.5rem,5vw,2.1rem)", letterSpacing: "0.05em" }}>
            {inv.bride} <span style={{ fontFamily: F.script, color: C.gold }}>&amp;</span> {inv.groom}
          </h1>
          <p className="mt-1" style={{ color: C.muted }}>
            Invitation link &amp; WhatsApp message generator
          </p>
        </header>

        <form
          onSubmit={generate}
          className="rounded-3xl p-6 sm:p-8"
          style={{ background: C.card, border: "1px solid rgba(194, 154, 78, 0.35)", boxShadow: "0 30px 60px -40px rgba(120,60,40,0.4)" }}
        >
          <div className="grid gap-5 sm:grid-cols-[170px_1fr]">
            <div>
              <label htmlFor="prefix" className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
                Select prefix
              </label>
              <select id="prefix" value={prefix} onChange={(e) => setPrefix(e.target.value as Prefix)} className={field} style={fieldStyle}>
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="guest" className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
                Guest name
              </label>
              <input
                id="guest"
                type="text"
                placeholder="e.g. Sanjaya"
                autoComplete="off"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={field}
                style={fieldStyle}
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 text-sm" style={{ color: "#a0453a" }} role="alert">
              {error}
            </p>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-transform active:scale-95"
              style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#C47D64,#9C5A45)", color: C.cream, boxShadow: "0 14px 30px -14px rgba(138,75,57,0.6)" }}
            >
              <Link2 className="h-4 w-4" aria-hidden /> Generate Link
            </button>
            <CopyButton disabled={!gen} onClick={() => gen && copy(gen.link, "Link copied!")}>
              <Copy className="h-4 w-4" aria-hidden /> Copy Link Only
            </CopyButton>
            <CopyButton disabled={!gen} onClick={() => gen && copy(gen.message, "Message copied!")}>
              <MessageCircle className="h-4 w-4" aria-hidden /> Copy Full Message
            </CopyButton>
          </div>
        </form>

        <AnimatePresence>
          {gen && (
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-3xl p-6 sm:p-8"
              style={{ background: C.card, border: "1px solid rgba(194, 154, 78, 0.35)" }}
              aria-live="polite"
            >
              {stale && (
                <p className="mb-4 rounded-xl px-4 py-2.5 text-sm" style={{ background: C.peachLight, color: C.primaryDark }}>
                  The prefix or name has changed — click <b>Generate Link</b> again to update.
                </p>
              )}
              <h2 className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
                Greeting
              </h2>
              <p className="mb-5" style={{ fontFamily: F.marcellus, color: C.primary, fontSize: "1.3rem" }}>
                Dear {gen.display} ❤️
              </p>

              <h2 className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
                Generated link
              </h2>
              <a
                href={gen.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-5 block break-all rounded-xl px-4 py-3 text-[0.95rem] underline-offset-2 hover:underline"
                style={{ fontFamily: F.sans, background: C.bg, border: "1px dashed rgba(194, 154, 78, 0.55)", color: C.primaryDark }}
              >
                {gen.link}
              </a>

              <h2 className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
                Message preview
              </h2>
              <pre
                className="whitespace-pre-wrap break-words rounded-xl px-4 py-4 text-[0.98rem] leading-relaxed"
                style={{ fontFamily: F.body, background: C.bg, border: "1px solid rgba(194, 154, 78, 0.25)", color: C.ink }}
              >
                {gen.message}
              </pre>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center" aria-live="polite" aria-atomic="true">
        <AnimatePresence>
          {toast && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm shadow-lg"
              style={{ fontFamily: F.sans, background: C.primary, color: C.cream }}
            >
              <Check className="h-4 w-4" aria-hidden /> {toast}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

function CopyButton({ disabled, onClick, children }: { disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100"
      style={{ fontFamily: F.sans, background: C.cream, color: C.primaryDark, border: "1px solid rgba(194, 154, 78, 0.6)" }}
    >
      {children}
    </button>
  );
}
