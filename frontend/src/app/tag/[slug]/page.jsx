

import TagClient from "./TagClient";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tagName = decodeURIComponent(slug).replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    title: `${tagName} Posts - ContentNest`,
    description: `Explore all posts tagged with ${tagName} on ContentNest.`,
    alternates: {
      canonical: `https://contentnest.blog/tag/${slug}`,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const tagName = decodeURIComponent(slug).replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  // Server-side fetching for Tags
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/tags/posts/tag/${slug}`, {
  
  });
  
  const data = res.ok ? await res.json() : [];

  const initialPosts = data
    .filter(post => post.status !== "trash")
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // --- TAG PAGE SCHEMA START ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${tagName} Posts | ContentNest`,
    "url": `https://contentnest.blog/tag/${slug}`,
    "description": `Explore all posts tagged with ${tagName} on ContentNest.`,
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": initialPosts.slice(0, 10).map((post, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://contentnest.blog/posts/${post.slug}`,
        "name": post.title,
      })),
    },
  };
  // --- TAG PAGE SCHEMA END ---

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TagClient initialPosts={initialPosts} slug={slug} />
    </>
  );
}
