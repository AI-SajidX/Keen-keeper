import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card bg-base-100 shadow-xl max-w-md w-full">
        <div className="card-body items-center text-center">
          <h1 className="text-8xl font-bold text-primary">404</h1>

          <h2 className="text-2xl font-bold">
            Page Not Found
          </h2>

          <p className="text-base-content/60">
            Sorry, the page you are looking for doesn't exist
            or has been moved.
          </p>

          <div className="card-actions mt-4">
            <Link href="/" className="btn btn-primary">
              <Home size={18} />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}