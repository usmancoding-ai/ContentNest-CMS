export default async function sitemap() {
  const baseUrl = 'https://contentnest.blog';
  const backendUrl = process.env.NEXT_PUBLIC_API; 

  try {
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
    ];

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

    return [
      {
        url: baseUrl,
        lastModified: new Date().toISOString(),
        changeFrequency: 'daily',
        priority: 1,
      },
      ...staticPages,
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
