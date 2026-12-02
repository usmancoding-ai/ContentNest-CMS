"use client";
import React from "react";
import Link from "next/link";
import useLoadMore from "@/hooks/useLoadMore";
import ButtonLoader from "@/components/ButtonLoader";
import SubscribeBox from "./SubscribeBox";
import "./UI.css";

export default function HomeClient({
breaking = [],
featured = [],
mustRead = [],
latestPosts = [],
sportsPost = [],
technologyPost = [],
categories = []
}) {
const { visibleCount, loadingMore, handleLoadMore } = useLoadMore(5);

// FIXED: Yahan 'latestPosts' use kiya hai jo props se aa raha hai
const visibleLatestPosts = latestPosts ? latestPosts.slice(0, visibleCount) : [];

const getCategorySlug = (catName) => {
const cat = categories.find((c) => c.name === catName);
return cat ? cat.slug : "#";
};


const truncateWords = (text, limit = 15) => {
if (!text) return "";
const words = text.split(" ");
return words.length > limit ? words.slice(0, limit).join(" ") + "..." : text;
};

return (
<>

  <main className="home-container">
    <div className="row first-row">
      {breaking.length > 0 && (
      <div className="col-50 big-post-card">
        <img src={breaking[0].image} alt={breaking[0].title} className="breaking-image" />
        <h1 className="breaking-title">
          <Link href={`/posts/${breaking[0].slug}`}>{breaking[0].title}</Link>
        </h1>
        <p className="breaking-description">
          {truncateWords(breaking[0].description, 40)}
        </p>
        <div className="breaking-meta">
          <Link href={`/category/${getCategorySlug(breaking[0].category)}`}>
          <span className="post-category">{breaking[0].category}</span>
          </Link>
        </div>

        {breaking[1] && (
        <div className="breaking-n2">
          <img src={breaking[1].image} alt={breaking[1].title} className="breaking-image" />
          <div>
            <h2 className="breaking-title-2">
              <Link href={`/posts/${breaking[1].slug}`}>{breaking[1].title}</Link>
            </h2>
            <p className="breaking-description">
              {truncateWords(breaking[1].description, 30)}
            </p>
            <div className="breaking-meta">
              <Link href={`/category/${getCategorySlug(breaking[1].category)}`}>
              <span className="post-category">{breaking[1].category}</span>
              </Link>
            </div>
          </div>
        </div>
        )}
      </div>
      )}

      <div className="col-25 vertical-posts">
        <h2 className="must-read">Featured Posts</h2>
        {featured.map((post) => (
        <div key={post._id} className="post-card-vertical">
          <div className="featured-post"><img src={post.image} alt={post.title} /></div>
          <div className="vertical-sec">
            <h4>
              <Link href={`/posts/${post.slug}`}>{post.title}</Link>
            </h4>
            <Link href={`/category/${getCategorySlug(post.category)}`}><small>{post.category}</small></Link>
          </div>
        </div>
        ))}
      </div>

      <div className="col-must-read">
        <h2 className="must-read">Must Read</h2>
        <div className="must-read-list">
          {mustRead.map((post) => (
          <div key={post._id} className="must-read-card">
            <div className="must-img"><img src={post.image} alt={post.title} /></div>
            <div className="must-data">
              <h4>
                <Link href={`/posts/${post.slug}`}>{post.title}</Link>
              </h4>
              <Link href={`/category/${getCategorySlug(post.category)}`}><small>{post.category}</small></Link>
            </div>
          </div>
          ))}
        </div>
      </div>
    </div>

    <div className="row second-row">

      <div className="col-80 all-posts-inline">
      
          <h2 className="must-read-one latest-margin">Latest Posts</h2>
            <div className="all-posts-latest-inline">
          {visibleLatestPosts.map((post) => (
          <div className="latestpost-card">
            <div key={post._id} className="post-card-inline">
              <div className="list"><img src={post.image} alt={post.title} /></div>
              <div className="post-lists">
                <p className="post-category">{post.category || "General"}</p>
                <h3>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="p-desc">{truncateWords(post.description, 30)}</p>
              </div>
            </div>
          </div>
          ))}
</div>
        

        {latestPosts.length > visibleCount && (
        <button className="load-more-btn" onClick={handleLoadMore} disabled={loadingMore}>
          {loadingMore ?
          <ButtonLoader /> : "Load More"}
        </button>
        )}

        <div className="category-news-section opinion-section row">
          <div className="news-title">
            {technologyPost[0] && (
            <Link href={`/category/technology`}>
            <h2 className="must-read-one">Technology</h2>
            </Link>
            )}
          </div>
          <div className="col-70 main-news-post">
            {technologyPost[0] && (
            <div className="post-card-big">
              <div className="col-img-main"><img src={technologyPost[0].image} alt={technologyPost[0].title} /></div>
              <div className="content-home">
                <h3>
                  <Link href={`/posts/${technologyPost[0].slug}`}>{technologyPost[0].title}</Link>
                </h3>
                <p>{technologyPost[0].description}</p>
                <Link href={`/category/${getCategorySlug(technologyPost[0].category)}`}>
                <small>{technologyPost[0].category}</small></Link>
              </div>
            </div>
            )}
          </div>
          <div className="col-28 side-news-posts">
            {technologyPost.slice(1, 5).map((post) => (
            <div key={post._id} className="post-card-small">
              <div className="col-img-main"><img src={post.image} alt={post.title} /></div>
              <div className="card-small">
                <h3>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                </h3>
                <Link href={`/category/${getCategorySlug(post.category)}`}><small>{post.category}</small></Link>
              </div>
            </div>
            ))}
            <div className="must-read-see">
              <Link href={`/category/technology`}><span>See full coverage</span></Link>
            </div>
          </div>
        </div>

        <div className="border-bar"><span></span></div>

        <div className="category-news-section row">
          <div className="news-title">
            <Link href={`/category/sports`}>
            <h2 className="must-read-one">Sports</h2>
            </Link>
          </div>
          <div className="col-70 main-news-post">
            {sportsPost[0] && (
            <div className="post-card-big">
              <div className="col-img-main"><img src={sportsPost[0].image} alt={sportsPost[0].title} /></div>
              <div className="content-home">
                <h3>
                  <Link href={`/posts/${sportsPost[0].slug}`}>{sportsPost[0].title}</Link>
                </h3>
                <p>{sportsPost[0].description}</p>
                <Link href={`/category/${getCategorySlug(sportsPost[0].category)}`}>
                <small>{sportsPost[0].category}</small></Link>
              </div>
            </div>
            )}
          </div>
          <div className="col-28 side-news-posts">
            {sportsPost.slice(1, 5).map((post) => (
            <div key={post._id} className="post-card-small">
              <div className="col-img-main"><img src={post.image} alt={post.title} /></div>
              <div className="card-small">
                <h3>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                </h3>
                <Link href={`/category/${getCategorySlug(post.category)}`}><small>{post.category}</small></Link>
              </div>
            </div>
            ))}
            <div className="must-read-see">
              <Link href={`/category/sports`}><span>See full coverage</span></Link>
            </div>
          </div>
        </div>
      </div>
      <div className="col-20 subscribe-wrapper">
        <SubscribeBox />
      </div>
    </div>
  </main>
</>
);
}
