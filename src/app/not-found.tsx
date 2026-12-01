import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center">
      <p className="text-7xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 text-3xl font-extrabold text-ink">Yeh page nahi mila</h1>
      <p className="mt-3 text-slate-600">Ho sakta hai link purana ho ya ghalat type hua ho.</p>
      <Link href="/" className="mt-8 rounded-full bg-brand-600 px-7 py-3.5 font-bold text-white hover:bg-brand-700">Home par Jayein</Link>
    </section>
  );
}
