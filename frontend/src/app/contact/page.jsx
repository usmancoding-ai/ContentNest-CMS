// src/app/contact/page.jsx
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us - ContentNest",
  description: "Get in touch with ContentNest for media enquiries, advertising, and general questions.",
  alternates: {
    canonical: "https://contentnest.blog/contact",
  },
};

export default function Page() {
  // --- CONTACT PAGE SCHEMA START ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Us | ContentNest",
    "description": "Contact page for ContentNest. Reach out for enquiries and support.",
    "url": "https://contentnest.blog/contact",
    "mainEntity": {
      "@type": "Organization",
      "name": "ContentNest",
      "url": "https://contentnest.blog",
      "logo": "https://contentnest.blog/aljazeera.webp",
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "info@contentnest.blog",
        "contactType": "customer service"
      }
    }
  };
  // --- CONTACT PAGE SCHEMA END ---

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactClient />
    </>
  );
}
