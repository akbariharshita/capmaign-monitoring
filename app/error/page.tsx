"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react"; 

export default function ErrorPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-red-50/60 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md text-center border border-red-100">
        <div className="flex justify-center mb-4">
          <AlertTriangle className="w-12 h-12 text-red-500" />
        </div>

        <h1 className="text-2xl font-bold mb-2 text-red-600">
          Oops! Something Went Wrong
        </h1>

        <p className="text-gray-600 mb-4">
          We ran into an unexpected issue while processing your request.
        </p>

        <p className="text-gray-500 mb-6 text-sm">
          This might be due to a temporary server error, unstable network, or an
          invalid request. Please try again or return to a safe page.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg border bg-gray-100 hover:bg-gray-200 transition"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
