import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#214F40] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Main Footer */}
        <div className="text-center py-10">

          {/* Logo */}
          <Link
            href="/"
            className="inline-block text-4xl sm:text-5xl font-bold tracking-tight"
          >
            KeenKeeper
          </Link>

          {/* Description */}
          <p className="text-white/75 text-xs mt-3 max-w-2xl mx-auto">
            Your personal shelf of meaningful connections. Browse, tend, and
            nurture the relationships that matter most.
          </p>

          {/* Social Links */}
          <h3 className="font-semibold text-sm mt-5 mb-3">
            Social Links
          </h3>

          <div className="flex items-center justify-center gap-2">

            {/* Instagram */}
            <a
              href="#"
              aria-label="Instagram"
              className="w-6 h-6 rounded-full bg-white text-[#214F40] flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="#214F40"
              >
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="#"
              aria-label="Facebook"
              className="w-6 h-6 rounded-full bg-white text-[#214F40] flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="#214F40"
              >
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5V10H7.5v3h2.4v8h3.6Z" />
              </svg>
            </a>

            {/* X */}
            <a
              href="#"
              aria-label="X"
              className="w-6 h-6 rounded-full bg-white text-[#214F40] flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="#214F40"
              >
                <path d="M18.9 2H22l-6.8 7.8L23 22h-6.1l-4.8-7.3L5.8 22H2.7l7.3-8.4L2 2h6.2l4.4 6.7L18.9 2zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20z" />
              </svg>
            </a>

          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/50">

          {/* Copyright */}
          <p>
            © {new Date().getFullYear()} KeenKeeper. All rights reserved.
          </p>

          {/* Policy Links */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </a>

            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Cookies
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}