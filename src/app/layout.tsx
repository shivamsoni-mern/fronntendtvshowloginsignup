import type { Metadata } from "next";
import Layout from "@/components/hoc/Layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "TV Show Explorer",
  description: "Explore your favorite TV shows with detailed information and episodes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
