import Link from "next/link";

export default function NotFound() {
  return (
    <main className="px-gutter py-32">
      <h1 className="heading mb-6">This model isn’t in the collection</h1>
      <Link href="/" className="text-2xl underline underline-offset-4">
        See all models
      </Link>
    </main>
  );
}
