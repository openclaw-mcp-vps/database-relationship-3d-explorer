import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Database Relationship 3D Explorer",
  description: "Explore database relationships in interactive 3D space"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a4128aee-f922-4fc6-ba57-027f727c2077"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
