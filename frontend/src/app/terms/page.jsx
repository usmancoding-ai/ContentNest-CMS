import TermsClient from "./TermsClient";

export const metadata = {
  title: "Terms & Conditions - ContentNest",
  description: "Read our terms and conditions to understand the rules, guidelines, and legal agreements for using the ContentNest platform.",
  alternates: {
    canonical: "https://contentnest.blog/terms",
  },
};

export default function Page() {
  // --- TERMS PAGE SCHEMA START ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Terms and Conditions | ContentNest",
    "description": "Rules, guidelines, and legal agreements for using the ContentNest platform.",
    "url": "https://contentnest.blog/terms",
    "publisher": {
      "@type": "Organization",
      "name": "ContentNest",
      "url": "https://contentnest.blog"
    }
  };
  // --- TERMS PAGE SCHEMA END ---

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TermsClient />
    </>
  );
}
