// src/app/posts/[slug]/page.jsx
import PostClient from "./PostClient";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts/${slug}`, {
   
  });

  const post = await res.json();


  
  const imageUrl = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `https://contentnest.blog${post.image}`
    : "https://contentnest.blog/banner.jpg";

  const title = post.title || "ContentNest";
  const description = post.description || "Global knowledge hub";

  return {
    title,
    description,
    keywords: post.metaKeywords || "",
    alternates: {
      canonical: `https://contentnest.blog/posts/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://contentnest.blog/posts/${slug}`,
      siteName: "ContentNest",
      locale: "en_US",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
      site: "@contentnest",
    },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts/${slug}`, {
  
  });
  
  if (!res.ok) return <div>Post not found</div>;
  
  const post = await res.json();
  // 1. Saari posts fetch karein (Jaise Home page par ho raha hai)
const allPostsRes = await fetch(`${process.env.NEXT_PUBLIC_API}/posts`, { next: { revalidate: 60 } });
const allPosts = allPostsRes.ok ? await allPostsRes.json() : [];

// 2. Views ke mutabiq top 6 posts filter karein
const mustReadData = Array.isArray(allPosts) 
  ? [...allPosts].sort((a, b) => b.views - a.views).slice(0, 10) 
  : [];

  // --- SCHEMA MARKUP START ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": post.title,
    "description": post.description,
    "image": [post.image],
    "datePublished": post.createdAt,
    "dateModified": post.updatedAt || post.createdAt,
    "author": [{
        "@type": "Person",
        "name": "ContentNest Team", // Aap apna naam bhi likh sakte hain
        "url": "https://contentnest.blog"
    }],
    "publisher": {
      "@type": "Organization",
      "name": "ContentNest",
      "logo": {
        "@type": "ImageObject",
        "url": "https://contentnest.blog/favicon.jpg" // Aapka logo URL
      }
    }
  };
  // --- SCHEMA MARKUP END ---

  return (
    <>
      {/* Google ko batane ke liye ke ye News Article hai */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PostClient initialPost={post} slug={slug} mustRead={mustReadData} />
    </>
  );
}
