// src/app/sitemap.js

export default async function sitemap() {
  const baseUrl = 'https://contentnest.blog';
  const backendUrl = process.env.NEXT_PUBLIC_API; 

  try {
    // 1. Static Pages define karein (About, Terms wagera)
    const staticPages = [
      {
        url: `${baseUrl}/about`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly',
        priority: 0.5,
      },
      {
        url: `${baseUrl}/terms`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly',
        priority: 0.5,
      },
      {
        url: `${baseUrl}/contact`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly',
        priority: 0.5,
      },
        {
        url: `${baseUrl}/privacy`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly',
        priority: 0.5,
      },
      // Aap yahan mazeed pages (e.g. /contact) bhi add kar sakte hain
    ];

    // 2. Tamam posts ki list fetch karein
    const response = await fetch(`${backendUrl}/posts`, {
      cache: 'no-store'
    });

    if (!response.ok) throw new Error('Failed to fetch all posts for sitemap');
    const posts = await response.json();

    const postUrls = Array.isArray(posts) ? posts.map((post) => ({
      url: `${baseUrl}/posts/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.createdAt || new Date()).toISOString(),
      changeFrequency: 'weekly',
      priority: 0.7,
    })) : [];

    // 3. Home, Static Pages aur Posts ko merge karke return karein
    return [
      {
        url: baseUrl,
        lastModified: new Date().toISOString(),
        changeFrequency: 'daily',
        priority: 1,
      },
      ...staticPages, // Yahan About aur Terms add ho gaye
      ...postUrls,
    ];
  } catch (error) {
    console.error("Sitemap generation error:", error);
    return [
      {
        url: baseUrl,
        lastModified: new Date().toISOString(),
      },
    ];
  }
}
