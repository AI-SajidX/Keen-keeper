import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "KeenKeeper | Keep Your Friendships Alive",
  description:
    "A simple way to track, manage, and maintain meaningful friendships.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}

        <Toaster
          position="top-right"
          richColors
          closeButton
        />
      </body>
    </html>
  );
}