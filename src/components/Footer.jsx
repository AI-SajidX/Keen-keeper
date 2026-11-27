import Link from "next/link";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo & Description */}
          <div className="text-center sm:text-left">
            <Link href="/" className="text-lg font-bold">
              <span className="text-[#214F40]">Keen</span>
              <span className="text-gray-900">Keeper</span>
            </Link>

            <p className="text-sm text-gray-500 mt-2 max-w-xs">
              Keep your friendships alive. Make time for the people who matter.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-5 text-sm">
            <Link
              href="/"
              className="text-gray-500 hover:text-[#214F40] transition-colors"
            >
              Home
            </Link>

            <Link
              href="/timeline"
              className="text-gray-500 hover:text-[#214F40] transition-colors"
            >
              Timeline
            </Link>

            <Link
              href="/stats"
              className="text-gray-500 hover:text-[#214F40] transition-colors"
            >
              Stats
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-100 mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} KeenKeeper. All rights reserved.
          </p>

          <p className="text-xs text-gray-400 flex items-center gap-1">
            Made with <Heart size={12} className="text-red-400 fill-red-400" />{" "}
            to keep friendships alive
          </p>
        </div>
      </div>
    </footer>
  );
}