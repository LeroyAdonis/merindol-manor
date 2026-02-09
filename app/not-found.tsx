import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-manor-stone-100">
      <div className="text-center">
        <h1 className="text-6xl font-serif font-bold text-manor-stone-900 mb-4">404</h1>
        <h2 className="text-3xl font-serif text-manor-stone-900 mb-6">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/" className="btn-primary inline-block">
          Return Home
        </Link>
      </div>
    </div>
  );
}
