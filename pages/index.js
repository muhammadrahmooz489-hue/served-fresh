import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>SSR Demo</h1>
      <ul>
        <li><Link href="/basic-ssr">Basic SSR (joke)</Link></li>
        <li><Link href="/ssr">SSR post</Link></li>
        <li><Link href="/ssr/2">Dynamic SSR post 2</Link></li>
        <li><Link href="/csr">CSR post</Link></li>
        <li><Link href="/ssg">SSG post</Link></li>
      </ul>
    </div>
  );
}
