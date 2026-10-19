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
    image: `${cleanUrl}/og-image.jpg`,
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
      { "@type": "Country", name: "Global" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "European Union" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Customer Support & Technical Advisory",
        email: "contact@whitesealabs.com",
        url: `${cleanUrl}/book-a-call`,
        availableLanguage: ["English"],
      },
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
      "Data Engineering & Real-Time Pipelines",
      "Cybersecurity & Zero-Trust Architecture",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering & Digital Product Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#software-development`,
            name: "Software Development",
            serviceType: "Full-Stack Web & SaaS",
            description:
              "Mission-critical web applications, high-throughput backend services, and scalable full-stack platforms engineered with Next.js, TypeScript, and Go.",
            url: `${cleanUrl}/services#software-development`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#ai-automation`,
            name: "AI & Automation Pipelines",
            serviceType: "Intelligent Workflows & Autonomous Agents",
            description:
              "Autonomous agents, multi-model LLM pipelines, document intelligence engines, and automated business workflows that eliminate manual friction.",
            url: `${cleanUrl}/services#ai-automation`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#business-solutions`,
            name: "Business Solutions & ERP",
            serviceType: "Operations & Scale",
            description:
              "Internal operations portals, custom CRM/ERP systems, executive telemetry dashboards, and centralized data hubs designed for enterprise throughput.",
            url: `${cleanUrl}/services#business-solutions`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#digital-products`,
            name: "Digital Products & MVPs",
            serviceType: "SaaS & Innovation",
            description:
              "High-velocity MVP engineering, commercial SaaS platforms, and browser extensions designed for immediate market traction and rapid monetization.",
            url: `${cleanUrl}/services#digital-products`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#cloud-devops`,
            name: "Cloud & DevOps Architecture",
            serviceType: "Infrastructure & Security",
            description:
              "Automated CI/CD pipelines, container orchestration, multi-region failover, and high-availability cloud infrastructure with 99.98% SLA.",
            url: `${cleanUrl}/services#cloud-devops`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#mobile-engineering`,
            name: "Mobile App Engineering",
            serviceType: "Cross-Platform Mobile",
            description:
              "Fluid iOS and Android native performance with offline-first synchronization, biometric security, and responsive touch micro-interactions.",
            url: `${cleanUrl}/services#mobile-engineering`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#design-systems`,
            name: "UI/UX & Product Design",
            serviceType: "UI/UX & Experience",
            description:
              "Conversion-optimized user interfaces, interactive component libraries, and polished design systems crafted with obsessive attention to craft.",
            url: `${cleanUrl}/services#design-systems`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#data-engineering`,
            name: "Data Engineering & Pipelines",
            serviceType: "Big Data & Analytics",
            description:
              "Scalable data ingestion pipelines, analytical data warehouses, and real-time streaming architectures capable of processing millions of events.",
            url: `${cleanUrl}/services#data-engineering`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#cyber-security`,
            name: "Cyber Security & Hardening",
            serviceType: "Security & Compliance",
            description:
              "Zero-trust security architecture, penetration audits, OWASP Top 10 hardening, and automated vulnerability scanning for regulatory peace of mind.",
            url: `${cleanUrl}/services#cyber-security`,
            provider: { "@id": `${cleanUrl}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${cleanUrl}/services#api-integrations`,
            name: "API & System Integrations",
            serviceType: "Systems & Webhooks",
            description:
              "Unified integration hubs connecting third-party platforms, ERPs, accounting software, and external webhooks with resilient retry queues.",
            url: `${cleanUrl}/services#api-integrations`,
            provider: { "@id": `${cleanUrl}/#organization` },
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

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${cleanUrl}/about#webpage`,
    url: `${cleanUrl}/about`,
    name: "About WhiteSea Labs | Enterprise Engineering & AI Consultancy",
    description:
      "Learn about WhiteSea Labs, our engineering ethos, senior leadership, core architectural principles, and track record delivering high-throughput digital systems.",
    isPartOf: {
      "@id": `${cleanUrl}/#website`,
    },
    about: {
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
      {
        "@type": "ListItem",
        position: 2,
        name: "About Us",
        item: `${cleanUrl}/about`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Services",
        item: `${cleanUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Our Work",
        item: `${cleanUrl}/our-work`,
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Why Us",
        item: `${cleanUrl}/why-us`,
      },
      {
        "@type": "ListItem",
        position: 6,
        name: "Book A Call",
        item: `${cleanUrl}/book-a-call`,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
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
