"use client";

import React from "react";
import { Footer7 } from "@/components/ui/footer-7";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const customSections = [
    {
      title: "Services",
      links: [
        { name: "Web Application Development", href: "/#services" },
        { name: "Mobile App Development", href: "/#services" },
        { name: "AI & Workflow Automation", href: "/#services" },
        { name: "Cloud Architecture & DevOps", href: "/#services" },
      ],
    },
    {
      title: "Company & Work",
      links: [
        { name: "Why Choose Us", href: "/#why-us" },
        { name: "Our Work & Case Studies", href: "/our-work" },
        { name: "How We Work", href: "/#process" },
        { name: "Who We Serve", href: "/#who-we-serve" },
        { name: "Tech Stack", href: "/#tech-stack" },
      ],
    },
    {
      title: "Resources & Legal",
      links: [
        { name: "Project Inquiry", href: "/#inquiry" },
        { name: "100% IP Security", href: "/#why-us" },
        { name: "Terms of Service", href: "#" },
        { name: "Privacy Policy", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    { icon: <FaInstagram className="size-5" />, href: "#", label: "Instagram" },
    { icon: <FaFacebook className="size-5" />, href: "#", label: "Facebook" },
    { icon: <FaTwitter className="size-5" />, href: "#", label: "Twitter" },
    { icon: <FaLinkedin className="size-5" />, href: "#", label: "LinkedIn" },
  ];

  const legalLinks = [
    { name: "Terms & Conditions", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Security & IP Transfer", href: "/#why-us" },
  ];

  return (
    <Footer7
      logo={{
        url: "/",
        src: "/favicon.png",
        alt: "WhiteSea Labs Logo",
        title: "WhiteSea Labs",
      }}
      description="Engineered digital products, AI automation systems, and scalable cloud architectures built for fast-growing businesses. 100% IP ownership guaranteed."
      sections={customSections}
      socialLinks={socialLinks}
      copyright={`© ${currentYear} WhiteSea Labs. All rights reserved.`}
      legalLinks={legalLinks}
    />
  );
}
