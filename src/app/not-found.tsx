import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="h2 sm:text-8xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-zinc-400">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Back home</Link>
          <Link href="/location" className="btn btn-ghost">Find a gym</Link>
        </div>
      </div>
    </section>
  );
}
