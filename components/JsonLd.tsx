import React from "react";

export default function JsonLd({ siteUrl = "https://whitesealabs.com" }: { siteUrl?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "WhiteSea Labs",
    url: siteUrl,
    logo: siteUrl + "/whitesea-logo.png",
    description:
      "An independent digital engineering studio creating thoughtful websites, software products and intelligent business systems.",
    email: "contact@whitesealabs.com",
    sameAs: [
      "https://www.linkedin.com/company/whitesea-labs",
      "https://www.instagram.com/whitesealabs",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
