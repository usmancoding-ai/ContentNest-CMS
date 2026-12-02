"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import PageLoader from "@/components/PageLoader";


function formatDate(date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const query = searchParams.get("query") || "";
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "relevance");

  const [posts, setPosts] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API}/posts`)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!posts || posts.length === 0) return;

    let filtered = posts.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase())
    );

    if (sortBy === "date") {
      filtered.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() // ✅ FIX
      );
    } else {
      filtered.sort(
        (a, b) =>
          b.title.toLowerCase().split(query.toLowerCase()).length -
          a.title.toLowerCase().split(query.toLowerCase()).length
      );
    }

    setResults(filtered);
  }, [posts, query, sortBy]);

  const getCategorySlug = (name) =>
    (name || "").toLowerCase().replace(/\s+/g, "-");

  const handleSortChange = (value) => {
    setSortBy(value);
    router.push(`/search?query=${query}&sort=${value}`);
  };

  return (
    <>

      <main>
        <div className="container searh-con">

          {loading ? (
            <PageLoader />
          ) : (
            <>
              <div className="result-limit">
                <h2>Search Results for "{query}"</h2>

                <div className="sort-options">
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => handleSortChange(e.target.value)}
                  >
                    <option value="relevance">Relevance</option>
                    <option value="date">Date</option>
                  </select>
                </div>
              </div>

              <div className="search-results-list list-new">
                {results.length > 0 ? (
                  results.map((post) => (
                    <div key={post._id} className="post-card-inline">
                      <div className="list">
                        <img src={post.image} alt={post.title} />
                      </div>

                      <div className="post-lists">
                        <h3>
                          <Link href={`/posts/${post.slug}`}>
                            {post.title}
                          </Link>
                        </h3>

                        <p>{post.description}</p>

                        {/* ✅ DATE ADDED */}
                        <p className="search-cate">
                          {formatDate(post.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No results found</p>
                )}
              </div>
            </>
          )}

        </div>
      </main>
    </>
  );
}
