// Dynamic route: /ssr/2 gives context.params.id = "2"
export async function getServerSideProps(context) {
  const { id } = context.params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) return { notFound: true };
  const data = await res.json();
  return { props: { post: data } };
}

export default function PostPage({ post }) {
  return (
    <div>
      <h1>Dynamic SSR Post #{post.id}</h1>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}
