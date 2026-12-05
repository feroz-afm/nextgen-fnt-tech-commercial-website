import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-28 text-center">
      <span className="kicker">404</span>
      <h1 className="mt-3 text-4xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-mute">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-8">Back to home</Link>
    </section>
  );
}
