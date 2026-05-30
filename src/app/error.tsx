'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Something went wrong!</h2>
      <p className="text-gray-500 mb-8 max-w-md text-center">
        We encountered an error while trying to process your request. Please try again.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="bg-gray-200 text-gray-900 px-6 py-2 rounded-md hover:bg-gray-300 transition-colors font-medium"
        >
          Try again
        </button>
        <Link 
          href="/"
          className="bg-rose-600 text-white px-6 py-2 rounded-md hover:bg-rose-700 transition-colors font-medium"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}
