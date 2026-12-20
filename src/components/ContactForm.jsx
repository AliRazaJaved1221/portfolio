import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { profile } from "../data/siteContent";
import { sendMessage } from "../lib/sendMessage";

const EMPTY = { name: "", email: "", phone: "", message: "", botcheck: "" };

function Field({ id, label, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        {label} {optional && <span className="normal-case tracking-normal text-muted/70">(optional)</span>}
      </label>
      {children}
    </div>
  );
}

const input =
  "w-full rounded-xl border border-line bg-paper/60 px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-accent/70 focus:bg-paper";

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | off

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await sendMessage(form);
      setStatus("sent");
      setForm(EMPTY);
    } catch (err) {
      setStatus(err.code === "not-configured" ? "off" : "error");
    }
  };

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="card mt-8 grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-10"
      noValidate={false}
    >
      <div className="sm:col-span-2">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Send me a message</h3>
        <p className="mt-2 text-[15px] text-muted">Tell me what you need, and I'll reply by email.</p>
      </div>

      <Field id="cf-name" label="Your name">
        <input id="cf-name" required autoComplete="name" value={form.name} onChange={set("name")} className={input} placeholder="Your full name" />
      </Field>
      <Field id="cf-email" label="Your email">
        <input id="cf-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={input} placeholder="you@example.com" />
      </Field>
      <Field id="cf-phone" label="Phone or WhatsApp" optional>
        <input id="cf-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} className={input} placeholder="+92 ..." />
      </Field>
      <div className="hidden sm:block" />
      <div className="sm:col-span-2">
        <Field id="cf-message" label="What do you need?">
          <textarea id="cf-message" required rows={5} value={form.message} onChange={set("message")} className={`${input} resize-y`} placeholder="A short description of your project or question" />
        </Field>
      </div>

      {/* Hidden field that only bots fill in */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" checked={Boolean(form.botcheck)} onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked ? "on" : "" }))} />

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="btn-accent disabled:cursor-wait disabled:opacity-70">
          {status === "sending" ? "Sending…" : (<>Send message <FiSend /></>)}
        </button>
        <div aria-live="polite" className="text-sm">
          {status === "sent" && (
            <p className="flex items-center gap-2 text-emerald-400"><FiCheckCircle /> Thanks! Your message has been sent.</p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-rose-400"><FiAlertCircle /> Something went wrong. Please try again, or email {profile.email}.</p>
          )}
          {status === "off" && (
            <p className="flex items-center gap-2 text-amber-300"><FiAlertCircle /> Sending isn't switched on yet. Please email {profile.email} for now.</p>
          )}
        </div>
      </div>
    </motion.form>
  );
}
