import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="text-8xl font-extrabold text-primary">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md opacity-70">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="btn btn-primary mt-8 rounded-full px-8">Back to Home</Link>
      </div>
    </div>
  );
}