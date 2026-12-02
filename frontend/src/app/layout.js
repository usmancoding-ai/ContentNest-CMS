import "./globals.css";
import "../App.css";
import { Inter } from "next/font/google";
import Providers from "./providers";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NextTopLoader from 'nextjs-toploader';
const inter = Inter({ subsets: ["latin"] });

// Categories fetch karne ka function
async function getCategories() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/category`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Layout Category Fetch Error:", error);
    return [];
  }
}

// Footer ke liye Posts fetch karne ka function
async function getFooterPosts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts`, {
      next: { revalidate: 60 }, // Taake footer posts har minute update ho sakein
    });
    if (!res.ok) return [];
    const data = await res.json();
    // Breaking aur Featured posts ko filter aur sort kiya
    return data
      .filter((p) => p.isBreaking || p.isFeatured)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 4);
  } catch (error) {
    console.error("Layout Footer Fetch Error:", error);
    return [];
  }
}

export const metadata = {
  title: "ContentNest - Global Knowledge Hub for News & Articles",
  description: "ContentNest is a global knowledge hub where you find latest news, articles, and insights from around the world.",
  icons: {
    icon: "/icon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "ContentNest - Global Knowledge Hub",
    description: "Read latest global news, articles, and insights on ContentNest.",
    url: "https://contentnest.blog",
    siteName: "ContentNest",
    locale: "en_US",
    images: [{
      url: "https://contentnest.blog/banner.jpg",
      width: 1200,
      height: 630,
      alt: "ContentNest Banner",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ContentNest - Global Knowledge Hub",
    description: "Read latest global news, articles, and insights on ContentNest.",
    images: ["https://contentnest.blog/banner.jpg"],
    site: "@yourusername",
  },
  alternates: {
    canonical: "https://contentnest.blog",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#000000",
};

export default async function RootLayout({ children }) {
  // Dono data calls parallel mein chalengi
  const [categories, footerPosts] = await Promise.all([
    getCategories(),
    getFooterPosts()
  ]);

  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XTZS2J9V2H"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XTZS2J9V2H');
          `}
        </Script>
          <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2200886747126088"
     crossorigin="anonymous"></script>
      </head>

      <body className={inter.className}>

        <h1 style={{ display: "none" }}>ContentNest</h1>
        <Providers>
          {/* Header persistent rahega */}
          <Header initialCategories={categories} />
          
          <NextTopLoader color="#006cb1" showSpinner={false} />
          {children}

          {/* Footer persistent rahega aur data server se lega */}
          <Footer initialPosts={footerPosts} />
        </Providers>
      </body>
    </html>
  );
}
