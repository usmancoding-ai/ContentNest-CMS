import PrivacyClient from "./PrivacyClient";

// SEO Metadata
export const metadata = {
  title: "Privacy Policy - ContentNest",
  description: "Read the Privacy Policy of ContentNest to understand how we collect, use, and protect your personal information.",
  alternates: {
    canonical: "https://contentnest.blog/privacy",
  },
};

export default function Page() {
  // --- PRIVACY POLICY SCHEMA START ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy Policy | ContentNest",
    "description": "Information on how ContentNest collects, uses, and protects user data.",
    "url": "https://contentnest.blog/privacy",
    "publisher": {
      "@type": "Organization",
      "name": "ContentNest",
      "url": "https://contentnest.blog"
    }
  };
  // --- PRIVACY POLICY SCHEMA END ---

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PrivacyClient />
    </>
  );
}
