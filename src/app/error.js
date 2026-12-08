"use client";
import Link from "next/link";

export default function Error({ error, reset }) {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="text-7xl">⚠️</p>
        <h1 className="mt-4 text-3xl font-extrabold">Something went wrong</h1>
        <p className="mx-auto mt-3 max-w-md opacity-70">
          {error?.message || "An unexpected error occurred. Please try again."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => reset()} className="btn btn-outline rounded-full px-8">Try Again</button>
          <Link href="/" className="btn btn-primary rounded-full px-8">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}