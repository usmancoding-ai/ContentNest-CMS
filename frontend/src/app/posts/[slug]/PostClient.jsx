// src/app/posts/[slug]/PostClient.jsx
"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

import useLoadMore from "@/hooks/useLoadMore";
import { FaShareAlt, FaFacebookF, FaTwitter, FaWhatsapp, FaLink } from "react-icons/fa";
import SubscribeBox from "@/components/SubscribeBox";
function formatDate(date) {
return new Date(date).toLocaleDateString("en-GB", {
day: "2-digit",
month: "short",
year: "numeric",
});
}

export default function PostDetails({ initialPost, slug, mustRead = [] }) {
const [post] = useState(initialPost);
const [relatedPosts, setRelatedPosts] = useState([]);
const [loadingRelated, setLoadingRelated] = useState(true);
const { visibleCount, loadingMore, handleLoadMore } = useLoadMore(10);

const [copied, setCopied] = useState(false);


useEffect(() => {
// Loader ko band karne ke liye (100ms delay)


if (!post) return;

// 1. Related Posts Fetching
if (post.category) {
fetch(`${process.env.NEXT_PUBLIC_API}/category/${post.category.toLowerCase().replace(/\s+/g, "-")}`)
.then((res) => res.json())
.then((posts) => {
const filtered = posts
.filter((p) => p._id !== post._id)
.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
setRelatedPosts(filtered);
})
.finally(() => setLoadingRelated(false));
}

// 2. View Count Update
fetch(`${process.env.NEXT_PUBLIC_API}/posts/${slug}/view`, { method: "POST" });

// return () => clearTimeout(loaderTimer);
}, [slug, post]);

const visibleRelated = relatedPosts.slice(0, visibleCount);


return (
<>

  <main className="post-details-container">
    <div className="container">
      <div className="row-details-page">
        <div className="col-details-one">
          <div className="details-page">
            <div className="meta-top">
              <span className="category">{post.category}</span>
              {post.tags && post.tags.length > 0 && (
              <>
                {" | "}
                {post.tags.map((tagSlug, i) => (
                <Link key={i} href={`/tag/${tagSlug}`}>
                <span className="tags" style={{ marginRight: '5px' , cursor: 'pointer' , textTransform: 'capitalize' }}>
                  {tagSlug.replace(/-/g, " ")}
                </span>
                </Link>
                ))}
              </>
              )}
            </div>

            <h1 className="title">{post.title}</h1>
            <h2 className="short-desc">{post.description}</h2>

            <div className="link-div">

              <div className="author" style={{ fontSize: '15px' , color: '#666' }}>
                By: <span style={{ fontWeight: 'bold' , color: '#111' }}>ContentNest Team</span>
              </div>
              |
              <div className="date">{formatDate(post.createdAt)}</div>


              <div className="share-wrapper">
                {/* <button className="share-btn">
                  <FaShareAlt />
                </button> */}
                <div className="share-dropdown">
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${typeof window !=='undefined' ?
                    window.location.href : '' }`} target="_blank" rel="noreferrer">
                    <FaFacebookF />
                  </a>
                  <a href={`https://twitter.com/intent/tweet?url=${typeof window !=='undefined' ? window.location.href
                    : '' }`} target="_blank" rel="noreferrer">
                    <FaTwitter />
                  </a>
                  <a href={`https://wa.me/?text=${typeof window !=='undefined' ? window.location.href : '' }`}
                    target="_blank" rel="noreferrer">
                    <FaWhatsapp />
                  </a>
                  <a onClick={()=> {
                    navigator.clipboard.writeText(window.location.href);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                    }} className="copy-link-btn">
                    <FaLink />
                  </a>
                  {copied && <span className="copy-link-btn-one">Copied!</span>}
                </div>
              </div>


              
            </div>

            <div className="img-details">
              {/* Wapas normal img tag use kiya ha */}
              <img src={post.image} alt={post.title} />
            </div>



            <div className="post-details-content" dangerouslySetInnerHTML={{ __html: post.details }} />
          </div>
        </div>
        <div className="col-details-two">
          <SubscribeBox />
          <div className="trending-section">
            <h2 className="must-read">Trending Posts</h2>
            {mustRead && mustRead.length > 0 ? (
            mustRead.map((item) => (
            <div key={item._id} className="must-read-card">
              <div className="must-img">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="must-data">
                <h4>
                  <Link href={`/posts/${item.slug}`}>{item.title}</Link>
                </h4>
                <Link href={`/category/${item.category ? item.category.toLowerCase().replace(/\s+/g, "-" ) : "#" }`}>
                {/* <small>{item.category}</small> */}
                </Link>
              </div>
            </div>
            ))
            ) : (
            <p><small>No trending posts found.</small></p>
            )}
          </div>
        </div>
      </div>
      {relatedPosts.length > 0 && (
      <div className="row cat-list new-style-cat detail-border">
        <div className="first-col">
          <div className="related-posts">
            <h3 className="related-heading">Related Posts</h3>
            <div className="related-post-list">
              {visibleRelated.map((rp) => (
              <div key={rp._id} className="post-card-inline">
                <div className="list">
                  <img src={rp.image} alt={rp.title} />
                </div>
                <div className="post-lists">
                  <p className="detail-paragraph">{rp.category}</p>
                  <h3>
                    <Link href={`/posts/${rp.slug}`}>{rp.title}</Link>
                  </h3>
                  <p className="p-desc">{rp.description}</p>
                  <p className="p-data">{formatDate(rp.createdAt)}</p>
                </div>
              </div>
              ))}

            </div>
          </div>
          {visibleCount < relatedPosts.length ? ( <button className="load-more-btn" onClick={handleLoadMore}
            disabled={loadingMore}>
            {loadingMore ? <span className="btn-loader"></span> : "Load More"}
            </button>
            ) : <p className="no-more-posts">No more posts</p>}

        </div>
        <div className="second-col">

        </div>
      </div>
      )}
    </div>
  </main>

</>
);
}
