"use client";
import Link from "next/link";
import React from "react";
import Image from "next/image";

export default function Footer({ initialPosts }) {
  const latestPosts = initialPosts || [];

  return (
    <div className="pageWrapper-one">
      <footer className="footer-one">
        <div className="container-one">

          <div className="footerColumn-one">
            <h3 className="columnTitle-one">About</h3>
            <ul className="linkList-one">
              <li><Link href="/about" className="link-one">About Us</Link></li>
              <li><Link href="/terms" className="link-one">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="link-one">Privacy Policy</Link></li>
              <li><Link href="/contact" className="link-one">Contact</Link></li>
            </ul>
          </div>

          <div className="footerColumn-one">
            <h3 className="columnTitle-one">Latest Posts</h3>
            {latestPosts.map((post) => (
              <div key={post._id} className="list-img-iline">
                <div className="list-img">
                  <Image 
                    src={post.image} 
                    alt={post.title} 
                    width={60} 
                    height={40} 
                    style={{ objectFit: 'cover', borderRadius: '4px' }}
                  />
                </div>
                <div className="ppost-lists-footer">
                  <h3>
                    <Link href={`/posts/${post.slug}`}>
                      {post.title.length > 45 ? post.title.slice(0, 45) + "..." : post.title}
                    </Link>
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="footerColumn-one">
            <Link href="/">
              <Image src="/aljazeera.webp" alt="ContentNest Logo" width={200} height={55} style={{ marginBottom: "20px" }} />
            </Link>
            <p><a href="mailto:info@contentnest.blog" className="link-one">info@contentnest.blog</a></p>
            <p style={{ fontSize: "14px", opacity: "0.7" }}>© 2026 <strong>ContentNest</strong>. All rights reserved.</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
