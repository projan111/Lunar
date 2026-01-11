"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: "mdi:instagram",
      href: "https://instagram.com",
      label: "Instagram",
    },
    { icon: "mdi:twitter", href: "https://twitter.com", label: "Twitter" },
    { icon: "mdi:facebook", href: "https://facebook.com", label: "Facebook" },
    { icon: "mdi:youtube", href: "https://youtube.com", label: "YouTube" },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-zinc-800 pb-8">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/logo/white-logo.png"
              alt="LUNAR Logo"
              width={120}
              height={40}
              className="hover:opacity-80 transition-opacity"
            />
          </Link>

          {/* Social Icons */}
          <div className="flex justify-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                aria-label={social.label}
              >
                <Icon icon={social.icon} width="24" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-between items-center text-center md:text-left gap-4 pt-8 text-sm text-zinc-500">
          <div className="flex justify-between gap-4 w-full">
            <p>&copy; {currentYear} LUNAR. All rights reserved.</p>
            <Link
              href="https://webxnepal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors items-center flex justify-center"
            >
              Designed and Developed by{" "}
              <Image
                src={"/logo/webx.png"}
                alt="Creative website designing company"
                height={80}
                width={80}
                className="inline-block w-16 ml-2 hover:scale-105 transition-transform"
                priority
              />
            </Link>
            <div className="flex gap-4 items-center">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
