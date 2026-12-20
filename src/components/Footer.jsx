import React from "react";
import { profile } from "../data/siteContent";

export default function Footer() {
  return (
    <footer className="container flex flex-col items-center justify-between gap-3 border-t border-line py-8 text-sm sm:flex-row">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p className="font-hand text-xl text-ink">made with care in {profile.location.split(",")[0]}</p>
      <a href="#hero" className="font-medium text-ink hover:text-accent">
        Back to top ↑
      </a>
    </footer>
  );
}
