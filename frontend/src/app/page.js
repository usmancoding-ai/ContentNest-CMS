import HomeClient from "@/components/HomeClient";

async function getData() {
  try {
    // API calls with timeout/error handling
    const [res, catRes] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API}/posts`, { next: { revalidate: 60 } }),
      fetch(`${process.env.NEXT_PUBLIC_API}/category`, { next: { revalidate: 3600 } })
    ]);

    if (!res.ok || !catRes.ok) return null;

    const data = await res.json();
    const categories = await catRes.json();

    if (!Array.isArray(data)) return null;

    const sortedPosts = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return {
      breaking: sortedPosts.filter((p) => p.isBreaking).slice(0, 2),
      featured: sortedPosts.filter((p) => p.isFeatured).slice(0, 6),
      mustRead: [...sortedPosts].sort((a, b) => b.views - a.views).slice(0, 6),
      sportsPost: sortedPosts.filter((p) => p.category === "Sports"),
      technologyPost: sortedPosts.filter((p) => p.category === "Technology"),
      // Latest posts filter
      latestPosts: sortedPosts.filter(p => 
        !p.isBreaking && 
        !p.isFeatured && 
        p.category !== "News" && 
        p.category !== "Opinion" && 
        p.status === "published"
      ),
      categories
    };
  } catch (error) {
    console.error("Data Fetching Error:", error);
    return null;
  }
}

export default async function Page() {
  const data = await getData();

  // Agar data load na ho sake
  if (!data) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Content loading issues...</h2>
        <p>Please check your internet or API connection.</p>
      </div>
    );
  }


// --- HOME PAGE SCHEMA START ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ContentNest",
    "alternateName": "Content Nest",
    "url": "https://contentnest.blog",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://contentnest.blog/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ContentNest",
      "logo": {
        "@type": "ImageObject",
        "url": "https://contentnest.blog/aljazeera.webp"
      }
    }
  };
  // --- HOME PAGE SCHEMA END ---



  return (
    <>
      {/* Search aur Brand Schema Google ke liye */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <HomeClient 
        breaking={data.breaking}
        featured={data.featured}
        mustRead={data.mustRead}
        latestPosts={data.latestPosts}
        sportsPost={data.sportsPost}
        technologyPost={data.technologyPost}
        categories={data.categories}
      />
    </>
  );
} 
