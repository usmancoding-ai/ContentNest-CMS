import AboutClient from "./AboutClient";

export const metadata = {
  title: "About Us - ContentNest",
  description: "Learn more about ContentNest, our mission, our story, and the team behind the news and sports updates.",
  alternates: {
    canonical: "https://contentnest.blog/about",
  },
};

export default function Page() {
  // --- ABOUT PAGE SCHEMA START ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Us | ContentNest",
    "description": "Learn about ContentNest, our mission to provide global news, and the story behind our platform.",
    "url": "https://contentnest.blog/about",
    "mainEntity": {
      "@type": "Organization",
      "name": "ContentNest",
      "url": "https://contentnest.blog",
      "logo": "https://contentnest.blog/aljazeera.webp",
      "description": "A global knowledge hub providing the latest news, sports updates, and in-depth articles."
    }
  };
  // --- ABOUT PAGE SCHEMA END ---

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutClient />
    </>
  );
}
