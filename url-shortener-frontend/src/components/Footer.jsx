import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative z-40 mt-auto border-t border-white/20 bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 py-8 text-white shadow-[0_-8px_30px_rgba(15,23,42,0.25)]">
      <div className="container mx-auto flex flex-col items-center gap-5 px-6 lg:flex-row lg:justify-between lg:px-14">
        <div className="text-center lg:text-left">
          <h2 className="mb-2 text-3xl font-bold tracking-wide">Linklytics</h2>
          <p className="text-sm text-slate-200 sm:text-base">
            Simplifying URL shortening for efficient sharing
          </p>
        </div>

        <p className="text-sm text-slate-200 lg:mt-0">
          &copy; 2026 Linklytics. All rights reserved.
        </p>

        <div className="mt-1 flex space-x-5 lg:mt-0">
          <a href="#" className="rounded-full bg-white/10 p-2 transition hover:-translate-y-0.5 hover:bg-white/20 hover:text-slate-100">
            <FaFacebook size={20} />
          </a>
          <a href="#" className="rounded-full bg-white/10 p-2 transition hover:-translate-y-0.5 hover:bg-white/20 hover:text-slate-100">
            <FaTwitter size={20} />
          </a>
          <a href="#" className="rounded-full bg-white/10 p-2 transition hover:-translate-y-0.5 hover:bg-white/20 hover:text-slate-100">
            <FaInstagram size={20} />
          </a>
          <a href="#" className="rounded-full bg-white/10 p-2 transition hover:-translate-y-0.5 hover:bg-white/20 hover:text-slate-100">
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;