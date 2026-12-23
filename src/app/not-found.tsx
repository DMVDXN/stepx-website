import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold">Sneaker not found</h1>
      <p className="mt-3 text-muted">That pair isn&apos;t in the catalog yet.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-brand px-6 py-2.5 font-semibold text-black">
        Back to StepX
      </Link>
    </div>
  );
}
