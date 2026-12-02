import CategoryClient from "./CategoryClient";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);

  return {
    title: `${categoryName} Archives - ContentNest`,
    description: `Browse all articles in the ${categoryName} category on ContentNest.`,
    alternates: {
      canonical: `https://contentnest.blog/category/${slug}`,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);

  // Server-side data fetch
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/category/${slug}`, {
  
  });
  
  const data = res.ok ? await res.json() : [];

  const initialPosts = data
    
    // .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // --- CATEGORY SCHEMA START ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${categoryName} Archives | ContentNest`,
    "url": `https://contentnest.blog/category/${slug}`,
    "description": `Read the latest ${categoryName} news and updates on ContentNest.`,
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": initialPosts.slice(0, 10).map((post, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://contentnest.blog/posts/${post.slug}`,
        "name": post.title
      }))
    }
  };
  // --- CATEGORY SCHEMA END ---

  return (
    <>
      {/* Category Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryClient initialPosts={initialPosts} slug={slug} />
    </>
  );
}
