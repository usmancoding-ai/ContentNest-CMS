export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: '/admin', // Aapka admin dashboard path yahan block ho jayega
      },
    ],
    sitemap: 'https://www.contentnest.blog/sitemap.xml',
  }
}
