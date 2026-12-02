"use client";
import React, { useState, useEffect } from "react";


import Link from "next/link";
import SubscribeBox from "@/components/SubscribeBox";
import useLoadMore from "@/hooks/useLoadMore";
import PageLoader from "@/components/PageLoader";

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function CategoryClient({ initialPosts, slug }) {
  const [posts] = useState(initialPosts || []);
  const { visibleCount, loadingMore, handleLoadMore } = useLoadMore(10);
  // const [showLoader, setShowLoader] = useState(true);

  // PageLoader ko thori dair dikhane ke liye (jaise pehle tha)
  // useEffect(() => {
  //   const timer = setTimeout(() => setShowLoader(false), 100); 
  //   return () => clearTimeout(timer);
  // }, []);

  const topPosts = posts.slice(0, 9);
  const remainingPosts = posts.slice(9);
  const visiblePosts = remainingPosts.slice(0, visibleCount);

  return (
    <>
   
      {/* {showLoader ? (
        <PageLoader />
      ) : ( */}


        <main className="container">
          <h1 className="category-title">{slug?.toUpperCase()}</h1>

          {posts.length === 0 ? (
            <div className="found-text">
              <p>No posts found in this category</p>
            </div>
          ) : (
            <>
              <div className="category-row-main">
                <div className="large-post-column">
                  {topPosts[0] && (
                    <div className="post-card-large-category">
                      <img src={topPosts[0].image} alt={topPosts[0].title} />
                      <p className="post-category">{topPosts[0].category?.name || slug}</p>
                      <Link href={`/posts/${topPosts[0].slug}`}>
                        <h2>{topPosts[0].title}</h2>
                      </Link>
                      <p>{topPosts[0].description}</p>
                      <p>{formatDate(topPosts[0].createdAt)}</p>
                    </div>
                  )}
                </div>

                <div className="small-post-column-category">
                  <div className="top-posts">
                    {topPosts.slice(1, 3).map((post) => (
                      <div key={post._id} className="post-card-small-category">
                        <div className="cate-res">
                          <img src={post.image} alt={post.title} />
                        </div>
                        <div className="cat-res-one">
                          <p className="post-category">{post.category?.name || slug}</p>
                          <Link href={`/posts/${post.slug}`}>
                            <h4>{post.title}</h4>
                          </Link>
                          <p>{formatDate(post.createdAt)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bottom-posts">
                    {topPosts.slice(3, 9).map((post) => (
                      <div key={post._id} className="post-card-small-category">
                        <div className="img-div">
                          <img src={post.image} alt={post.title} />
                        </div>
                        <div className="bottom-posts-text">
                          <p className="post-category">{post.category?.name || slug}</p>
                          <Link href={`/posts/${post.slug}`}>
                            <h4>{post.title}</h4>
                          </Link>
                          <p>{formatDate(post.createdAt)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="row cat-list new-style-cat">
                <div className="first-col">
                  <div className="load-more-row">
                    {visiblePosts.map((post) => (
                      <div key={post._id} className="post-card-inline">
                        <div className="list">
                          <img src={post.image} alt={post.title} />
                        </div>
                        <div className="post-lists">
                          <p className="post-category">{post.category?.name || slug}</p>
                          <h3>
                            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                          </h3>
                          <p className="p-desc">{post.description}</p>
                          <p className="p-data">{formatDate(post.createdAt)}</p>
                        </div>
                      </div>
                    ))}

                   
                  </div>
 {visibleCount < remainingPosts.length ? (
                      <button className="load-more-btn" onClick={handleLoadMore} disabled={loadingMore}>
                        {loadingMore ? <span className="btn-loader"></span> : "Load More"}
                      </button>
                    ) : remainingPosts.length > 0 ? (
                      <p className="no-more-posts">No more posts</p>
                    ) : null}

                </div>
                <div className="second-col">
                  <SubscribeBox />
                </div>
              </div>
            </>
          )}
        </main>

       {/* )} */}
     
    </>
  );
}
