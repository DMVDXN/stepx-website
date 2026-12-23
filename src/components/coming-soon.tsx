import Link from "next/link";

/** Placeholder for pages that need accounts (roadmap step 3). */
export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="mt-3 text-muted">{description}</p>
      <p className="mt-2 text-sm text-muted">This arrives once accounts are added.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-brand px-6 py-2.5 font-semibold text-black">
        Back to StepX
      </Link>
    </div>
  );
}
