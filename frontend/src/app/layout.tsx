import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume Generator - Create Your Perfect Resume",
  description: "Generate professional, eye-catching resumes with multiple stunning templates. Transform your career story into an impressive resume.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
