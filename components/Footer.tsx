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
        { name: "Web Application Development", href: "/services#software-development" },
        { name: "Mobile App Development", href: "/services#mobile-engineering" },
        { name: "AI & Workflow Automation", href: "/services#ai-automation" },
        { name: "Cloud Architecture & DevOps", href: "/services#cloud-devops" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About WhiteSea Labs", href: "/about" },
        { name: "Why Choose Us", href: "/why-us" },
        { name: "Our Work & Case Studies", href: "/our-work" },
        { name: "100% IP Ownership Guarantee", href: "/why-us" },
      ],
    },
    {
      title: "Resources & Engagement",
      links: [
        { name: "Book An Engineering Call", href: "/book-a-call" },
        { name: "Engineering Services", href: "/services" },
        { name: "Client Confidentiality & NDA", href: "/why-us" },
        { name: "Terms & Delivery Policy", href: "/why-us" },
      ],
    },
  ];

  const socialLinks = [
    { icon: <FaInstagram className="size-5" />, href: "https://www.instagram.com/whitesealabs/", label: "Instagram" },
    { icon: <FaLinkedin className="size-5" />, href: "https://www.linkedin.com/company/whitesealabs", label: "LinkedIn" },
    { icon: <FaTwitter className="size-5" />, href: "https://twitter.com/whitesealabs", label: "Twitter" },
  ];

  const legalLinks = [
    { name: "Terms & Conditions", href: "/why-us" },
    { name: "Privacy Policy", href: "/why-us" },
    { name: "100% IP Transfer", href: "/why-us" },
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
