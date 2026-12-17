import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="bg-navy grid-bg text-white">
      <div className="wrap py-32 md:py-44 text-center">
        <p className="font-mono text-emerald tracking-[0.3em] text-sm">ERROR 404</p>
        <h1 className="h1 mt-6">Page not found</h1>
        <p className="mt-6 text-steel text-lg max-w-xl mx-auto">The page you are looking for doesn&rsquo;t exist or has been moved.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn bg-emerald text-navy hover:bg-white">Back to home</Link>
          <Link href="/contact/" className="btn border border-steel/40 hover:border-emerald hover:text-emerald">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
