import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-6">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-4xl">That page does not exist.</h1>
      <Link href="/" className="btn btn-primary mt-8">Back home</Link>
    </div>
  );
}
