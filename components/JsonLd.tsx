import React from "react";

interface JsonLdProps {
  siteUrl?: string;
}

export default function JsonLd({ siteUrl = "https://whitesealabs.com" }: JsonLdProps) {
  const cleanUrl = siteUrl.replace(/\/$/, "");

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${cleanUrl}/#organization`,
    name: "WhiteSea Labs",
    legalName: "WhiteSea Labs",
    url: cleanUrl,
    logo: {
      "@type": "ImageObject",
      url: `${cleanUrl}/logo.png`,
      width: 512,
      height: 512,
    },
    image: `${cleanUrl}/developer-workstation.webp`,
    description:
      "We engineer digital solutions for modern businesses. From custom web and mobile applications to AI systems, workflow automation, and browser tools, we craft technology around your operations.",
    email: "contact@whitesealabs.com",
    priceRange: "$$$",
    currenciesAccepted: "EUR, USD",
    paymentAccepted: "Bank Transfer, Credit Card, Stripe",
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "Country", "name": "Global" },
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "European Union" },
      { "@type": "Country", "name": "United Kingdom" },
    ],
    knowsAbout: [
      "Web Application Engineering",
      "Custom Software Systems",
      "Business Workflow Automation",
      "Artificial Intelligence & Machine Learning",
      "Mobile App Development",
      "Chrome Extensions & Browser Tools",
      "Cloud & API Architecture",
      "Distributed Backend Systems",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering & Digital Product Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Application Engineering",
            description:
              "Custom SaaS platforms, responsive web apps, internal portals, and high-throughput dashboard systems.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Business Automation & Pipelines",
            description:
              "End-to-end workflow automation, form-to-database synchronization, CRM automation, and operational process streamlining.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI & Machine Learning Systems",
            description:
              "Private LLM integrations, document OCR parsing, domain-tuned semantic retrieval, and intelligent automation agents.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile Application Engineering",
            description:
              "Cross-platform iOS and Android mobile applications with offline synchronization, push notifications, and cloud backends.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Software & Cloud Architecture",
            description:
              "Tailored enterprise software systems with 100% client-owned source code, high availability, and resilient microservices.",
          },
        },
      ],
    },
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${cleanUrl}/#website`,
    url: cleanUrl,
    name: "WhiteSea Labs",
    description: "Engineered Software & AI Solutions for modern businesses.",
    publisher: {
      "@id": `${cleanUrl}/#organization`,
    },
    inLanguage: "en-US",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${cleanUrl}/#faq`,
    mainEntity: [
      {
        "@type": "Question",
        name: "What software services does WhiteSea Labs engineer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "WhiteSea Labs builds custom digital products tailored to business workflows: web applications, mobile apps (iOS & Android), AI & machine learning systems, workflow automation, browser tools (Chrome extensions), and cloud backend APIs.",
        },
      },
      {
        "@type": "Question",
        name: "Do clients retain full ownership of the intellectual property and code?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. 100% of all source code, architecture, designs, and intellectual property belong exclusively to the client upon delivery with zero vendor lock-in or recurring proprietary license fees.",
        },
      },
      {
        "@type": "Question",
        name: "What engagement models does WhiteSea Labs offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We offer three engagement models: Fixed Scope & Milestones (defined milestones and transparent pricing), Dedicated Team (dedicated engineers for ongoing product growth), and Retainer & Technical Advisory (continuous maintenance and enhancements).",
        },
      },
      {
        "@type": "Question",
        name: "How is confidentiality and business data protected?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We execute a binding mutual Non-Disclosure Agreement (NDA) before reviewing any confidential materials. Solutions are architected with enterprise-grade encryption, zero unapproved third-party data sharing, and stringent access controls.",
        },
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: cleanUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
