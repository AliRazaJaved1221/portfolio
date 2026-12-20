import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "../data/siteContent";

// Floating WhatsApp button on every page. It opens a chat with the
// number in portfolioData.js (digits only, country code first).
export default function WhatsAppButton() {
  const number = profile.phone.replace(/\D/g, "");
  if (!number) return null;
  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-110 active:scale-95 sm:bottom-6 sm:right-6"
    >
      <FaWhatsapp size={30} aria-hidden="true" />
    </a>
  );
}
