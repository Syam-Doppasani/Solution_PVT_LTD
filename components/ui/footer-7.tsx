import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export interface Footer7Props {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  sections?: Array<{
    title: string;
    links: Array<{ name: string; href: string }>;
  }>;
  description?: string;
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
  }>;
  copyright?: string;
  legalLinks?: Array<{
    name: string;
    href: string;
  }>;
}

const defaultSections = [
  {
    title: "Services",
    links: [
      { name: "Web Application Development", href: "/services#software-development" },
      { name: "Mobile App Development", href: "/services#mobile-engineering" },
      { name: "AI & Workflow Automation", href: "/services#ai-automation" },
      { name: "Cloud Architecture & DevOps", href: "/services#cloud-devops" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Why Choose Us", href: "/why-us" },
      { name: "Our Work & Case Studies", href: "/our-work" },
      { name: "Engineering Services", href: "/services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Book An Engineering Call", href: "/book-a-call" },
      { name: "Technical Advisory", href: "/why-us" },
      { name: "Client Confidentiality & NDA", href: "/why-us" },
      { name: "IP Ownership Guarantee", href: "/why-us" },
    ],
  },
];

const defaultSocialLinks = [
  { icon: <FaInstagram className="size-5" />, href: "https://www.instagram.com/whitesealabs/", label: "Instagram" },
  { icon: <FaLinkedin className="size-5" />, href: "https://www.linkedin.com/company/whitesealabs", label: "LinkedIn" },
  { icon: <FaTwitter className="size-5" />, href: "https://twitter.com/whitesealabs", label: "Twitter" },
];

const defaultLegalLinks = [
  { name: "Terms & Conditions", href: "/why-us" },
  { name: "Privacy Policy", href: "/why-us" },
  { name: "100% IP Transfer", href: "/why-us" },
];

export const Footer7 = ({
  logo = {
    url: "/",
    src: "/whitesea-logo.png",
    alt: "WhiteSea Labs Logo",
    title: "WhiteSea Labs",
  },
  sections = defaultSections,
  description = "Engineered digital products, AI automation systems, and scalable cloud architectures built for fast-growing businesses.",
  socialLinks = defaultSocialLinks,
  copyright = `© ${new Date().getFullYear()} WhiteSea Labs. All rights reserved.`,
  legalLinks = defaultLegalLinks,
}: Footer7Props) => {
  return (
    <footer className="py-10 sm:py-12 bg-[#0A0A0C] text-white border-t border-white/10 select-none">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex w-full flex-col justify-between gap-8 lg:flex-row lg:items-start lg:text-left">
          {/* Brand Info */}
          <div className="flex w-full flex-col gap-4 lg:items-start max-w-sm shrink-0">
            {/* Logo & Title */}
            <Link href={logo.url} className="group inline-flex items-center gap-2.5">
              <div className="relative h-8 sm:h-9 w-auto flex items-center justify-center shrink-0">
                {logo.src.startsWith("/") ? (
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    title={logo.title}
                    width={40}
                    height={40}
                    style={{ height: "32px", width: "auto" }}
                    className="max-h-8 sm:max-h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
                    unoptimized
                  />
                ) : (
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    title={logo.title}
                    className="h-8 max-h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
                  />
                )}
              </div>
              <span className="text-lg sm:text-xl font-brand font-bold tracking-tight text-white leading-none">
                {logo.title}
              </span>
            </Link>

            <p className="text-xs sm:text-sm leading-relaxed text-neutral-400 font-ui">
              {description}
            </p>

            <ul className="flex items-center space-x-4 text-neutral-400">
              {socialLinks.map((social, idx) => (
                <li
                  key={idx}
                  className="font-medium hover:text-white transition-colors duration-200"
                >
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="p-1 inline-block hover:scale-110 transition-transform duration-200"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Links Columns */}
          <div className="grid w-full grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 lg:max-w-2xl">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-3 font-brand font-bold text-xs sm:text-sm tracking-wider uppercase text-white/90">
                  {section.title}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-400">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx} className="font-medium hover:text-white transition-colors duration-200">
                      {link.href.startsWith("/") ? (
                        <Link href={link.href} className="hover:underline">
                          {link.name}
                        </Link>
                      ) : (
                        <a href={link.href} className="hover:underline">
                          {link.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="mt-8 sm:mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[12px] font-medium text-neutral-400 md:flex-row md:items-center md:text-left">
          <p className="order-2 lg:order-1">{copyright}</p>
          <ul className="order-1 flex flex-wrap gap-4 md:order-2 md:gap-6">
            {legalLinks.map((link, idx) => (
              <li key={idx} className="hover:text-white transition-colors duration-200">
                {link.href.startsWith("/") ? (
                  <Link href={link.href} className="hover:underline">
                    {link.name}
                  </Link>
                ) : (
                  <a href={link.href} className="hover:underline">
                    {link.name}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
