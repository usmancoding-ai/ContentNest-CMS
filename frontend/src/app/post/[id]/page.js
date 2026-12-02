export async function generateMetadata({ params }) {
  const post = await fetch(`${process.env.NEXT_PUBLIC_API}/post/${params.id}`)
  .then(res => res.json());

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: [post.image],
      url: `https://http://contentnest.blog/post/${params.id}`,
    },
  };
}