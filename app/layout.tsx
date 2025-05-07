import type { Metadata } from "next";
import "@radix-ui/themes/styles.css";
import { Inter } from "next/font/google";
import "./globals.css";
import { Theme, ThemePanel } from "@radix-ui/themes";
import "./theme-config.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "TrackIt.md",
  description: `TrackIt.md is a sleek, developer-friendly issue tracking platform built for clarity and control. With a built-in Markdown editor, it lets you log bugs, feature requests, and project notes in a structured, readable format. Whether you're solo or working with a team, TrackIt.md makes it effortless to organize tasks, document progress, and communicate clearly—without sacrificing simplicity`,
  openGraph: {
    title: "TrackIt.md",
    description: `TrackIt.md is a sleek, developer-friendly issue tracking platform built for clarity and control. With a built-in Markdown editor, it lets you log bugs, feature requests, and project notes in a structured, readable format. Whether you're solo or working with a team, TrackIt.md makes it effortless to organize tasks, document progress, and communicate clearly—without sacrificing simplicity`,
    url: "https://mywebsite.com",
    siteName: "My Website",
    images: [
      {
        url: "https://mywebsite.com/issue_tracker_logo.jpeg",
        width: 1200,
        height: 630,
        alt: "TrackIt.md",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Theme accentColor="blue" grayColor="olive" scaling="110%">
          <main>{children}</main>
        </Theme>
      </body>
    </html>
  );
}
