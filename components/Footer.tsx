import React from "react";
import Link from "next/link";
import Image from "next/image";
import BrandIcon from "@/components/BrandIcon";

const socials: { name: string; href: string; icon: string }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/byanuj4u/", icon: "person" },
  { name: "WhatsApp", href: "https://wa.me/919123997677", icon: "chat" },
  { name: "Telegram", href: "https://t.me/anujmishra4u", icon: "send" },
];

const quickLinks = [
  { name: "Services", href: "/services" },
  { name: "Editing System", href: "/editing-system" },
  { name: "Portfolio", href: "/work" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

  const tools = [
    { name: "Resources", href: "/resources" },
    { name: "Free Channel Audit", href: "/youtube-funnel" },
    { name: "Free LinkedIn Plan", href: "/linkedin-funnel" },
    { name: "Reel Hooks Generator", href: "/reel-hooks" },
    { name: "All Free Tools", href: "/free-tools" },
  ];

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0f] text-[#f5f5f7] w-full pt-16 pb-10 mt-auto">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-5 text-center md:text-left flex flex-col items-center md:items-start">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <Image
                src="/anuj-logo.jpg"
                alt="Anuj Mishra"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-white/20 shrink-0"
              />
              <span className="font-serif-accent text-[21px] font-extrabold leading-none tracking-[-0.03em] text-white">
                Anuj Mishra
              </span>
            </Link>
            <p className="text-[15px] leading-relaxed text-white/55 max-w-sm mb-6">
              I help creators and brands grow reach and revenue with video, thumbnails and social content.
            </p>
            <a
              href="mailto:contact@anuj4u.in"
              className="text-[15px] font-medium text-white hover:text-white/70 transition-colors"
            >
              contact@anuj4u.in
            </a>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-2 md:col-start-7 text-center md:text-left">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-white/60 hover:text-white transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Free tools */}
          <div className="md:col-span-2 text-center md:text-left">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-4">
              Free tools
            </h4>
            <ul className="space-y-2.5">
              {tools.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-white/60 hover:text-white transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2 text-center md:text-left">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-4">
              Connect
            </h4>
            {socials.length > 0 ? (
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 transition-colors duration-150"
                    aria-label={social.name}
                  >
                    {social.name === "LinkedIn" ? (
                      <BrandIcon brand="linkedin" size={16} mono />
                    ) : (
                      <span className="material-symbols-outlined text-[18px]">
                        {social.icon}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-[14px] text-white/50 mb-6">
                Prefer email? Write to contact@anuj4u.in.
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[12px] text-white/40">
            © {new Date().getFullYear()} Anuj Mishra. All rights reserved.
          </p>
          <Link href="/privacy-policy" className="text-[12px] text-white/40 hover:text-white/70 transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
