import type { Metadata } from "next";
import "@radix-ui/themes/styles.css";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar";
import { Theme, ThemePanel } from "@radix-ui/themes";
import "./theme-config.css";

export const metadata: Metadata = {
  title: "Issue Tracker",
  description: "Muna rest",
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Theme accentColor="blue" grayColor="olive" scaling="110%">
          <Navbar />
          <main>{children}</main>
        </Theme>
      </body>
    </html>
  );
}
