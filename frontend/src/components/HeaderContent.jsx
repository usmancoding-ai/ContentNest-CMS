import HomeClient from "@/components/HomeClient";

async function getData() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts`, { 
    next: { revalidate: 60 } 
  });
  const catRes = await fetch(`${process.env.NEXT_PUBLIC_API}/category`, { 
    next: { revalidate: 3600 } 
  });
  
  if (!res.ok || !catRes.ok) return null;

  const data = await res.json();
  const categories = await catRes.json();

  const sortedPosts = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return {
    breaking: sortedPosts.filter((p) => p.isBreaking).slice(0, 2),
    featured: sortedPosts.filter((p) => p.isFeatured).slice(0, 6),
    mustRead: [...sortedPosts].sort((a, b) => b.views - a.views).slice(0, 6),
    newsPosts: sortedPosts.filter((p) => p.category === "News"),
    opinionPost: sortedPosts.filter((p) => p.category === "Opinion"),
    latestPosts: sortedPosts.filter(p => !p.isBreaking && !p.isFeatured && p.category !== "News" && p.category !== "Opinion" && p.status === "published").slice(0, 10),
    categories
  };
}

export default async function Page() {
  const data = await getData();

  if (!data) return <div>Failed to load content</div>;

  return (
    <HomeClient 
      breaking={data.breaking}
      featured={data.featured}
      mustRead={data.mustRead}
      latestPosts={data.latestPosts}
      newsPosts={data.newsPosts}
      opinionPost={data.opinionPost}
      categories={data.categories}
    />
  );
}