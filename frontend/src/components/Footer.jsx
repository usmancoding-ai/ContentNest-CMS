// "use client";

// import Link from "next/link";
// import React, { useEffect, useState } from "react";
// import Image from "next/image"; // Image import kiya

// export default function FooterPage() {
//   const [latestPosts, setLatestPosts] = useState([]);

//   useEffect(() => {
//     const fetchAllPosts = async () => {
//       try {
//         const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts`);
//         if (!res.ok) return;
//         const data = await res.json();
//         if (Array.isArray(data)) {
//           const sortedPosts = data.sort(
//             (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
//           );
//           // Breaking aur Featured posts nikaal liye
//           setLatestPosts(
//             sortedPosts
//               .filter((p) => p.isBreaking || p.isFeatured)
//               .slice(0, 4)
//           );
//         }
//       } catch {
//         // silent fail
//       }
//     };
//     fetchAllPosts();
//   }, []);

//   return (
//     <div className="pageWrapper-one">
//       <footer className="footer-one">
//         <div className="container-one">

//           {/* Column 1: Links */}
//           <div className="footerColumn-one">
//             <h3 className="columnTitle-one">About</h3>
//             <ul className="linkList-one">
//               <li><Link href="/about" className="link-one">About Us</Link></li>
//               <li><Link href="/terms" className="link-one">Terms & Conditions</Link></li>
//               <li><Link href="/privacy" className="link-one">Privacy Policy</Link></li>
//               <li><Link href="/contact" className="link-one">Contact</Link></li>
//             </ul>
//           </div>

//           {/* Column 2: Dynamic Posts */}
//           <div className="footerColumn-one">
//             <h3 className="columnTitle-one">Latest Posts</h3>
//             {latestPosts.map((post) => (
//               <div key={post._id} className="list-img-iline">
//                 <div className="list-img">
//                   {/* Standard img ki jagah Next.js Image use karein */}
//                   <Image 
//                     src={post.image} 
//                     alt={post.title} 
//                     width={60} 
//                     height={40} 
//                     style={{ objectFit: 'cover', borderRadius: '4px' }}
//                   />
//                 </div>
//                 <div className="ppost-lists-footer">
//                   <h3>
//                     <Link href={`/posts/${post.slug}`}>
//                       {post.title.length > 45
//                         ? post.title.slice(0, 45) + "..."
//                         : post.title}
//                     </Link>
//                   </h3>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Column 3: Branding */}
//           <div className="footerColumn-one">
//             <Link href="/">
//               <Image
//                 src="/aljazeera.webp"
//                 alt="ContentNest Logo"
//                 width={200}
//                 height={55}
//                 style={{ marginBottom: "20px" }}
//               />
//             </Link>

//             <p style={{ marginBottom: "10px" }}>
//               <a href="mailto:info@contentnest.blog" className="link-one">
//                 info@contentnest.blog
//               </a>
//             </p>

//             <p style={{ fontSize: "14px", opacity: "0.7" }}>
//               © 2026 <strong>ContentNest</strong>. All rights reserved.
//             </p>
//           </div>

//         </div>
//       </footer>
//     </div>
//   );
// }



"use client";
import Link from "next/link";
import React from "react";
import Image from "next/image";

// initialPosts Layout se prop ke taur par aayengi
export default function Footer({ initialPosts }) {
  const latestPosts = initialPosts || [];

  return (
    <div className="pageWrapper-one">
      <footer className="footer-one">
        <div className="container-one">

          {/* Column 1: Links */}
          <div className="footerColumn-one">
            <h3 className="columnTitle-one">About</h3>
            <ul className="linkList-one">
              <li><Link href="/about" className="link-one">About Us</Link></li>
              <li><Link href="/terms" className="link-one">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="link-one">Privacy Policy</Link></li>
              <li><Link href="/contact" className="link-one">Contact</Link></li>
            </ul>
          </div>

          {/* Column 2: Posts (Ab ye foran load hongi) */}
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

          {/* Column 3: Logo */}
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
