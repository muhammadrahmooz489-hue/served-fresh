// Fetched on the server at request time. /ssr?id=3 loads post 3.
export async function getServerSideProps(context) {
  const id = context.query.id || 1;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) return { notFound: true };
  const data = await res.json();
  return { props: { post: data } };
}

function SSRPage({ post }) {
  return (
    <div>
      <h1>Server-Side Rendered Post</h1>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}

export default SSRPage;
