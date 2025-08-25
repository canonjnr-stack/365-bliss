// app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "For My Likkle Spoon 💜",
  description: "A love letter page built with Next.js & Tailwind",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-pink-50">{children}</body>
    </html>
  );
}
