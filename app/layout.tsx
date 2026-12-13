
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahyeza Mae Aizel Arangilan | Portfolio",
  description:
    "Portfolio of Ahyeza Mae Aizel Arangilan, Associate Software Engineer at Accenture, with experience in application development, software testing, and technical troubleshooting.",
  keywords: [
    "Ahyeza Mae Aizel Arangilan",
    "Associate Software Engineer",
    "Software Developer",
    "Software Testing",
    "Next.js",
    "React",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
