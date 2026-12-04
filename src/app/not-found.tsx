import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white">
      <p className="font-serif text-7xl font-bold">404</p>
      <h1 className="mt-4 font-serif text-2xl uppercase">Page not found</h1>
      <Link href="/" className="mt-8 border border-white px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black">Back to Home</Link>
    </main>
  );
}
