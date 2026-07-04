import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuroraBackground } from "@/components/aurora-background";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SearchPalette } from "@/components/quick-search";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05060a" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://calcverse.vercel.app"),
  manifest: "/manifest.json",
  title: {
    default: "CalcVerse — Beautiful calculators for every domain",
    template: "%s · CalcVerse",
  },
  description:
    "16 fast, private, beautifully designed calculators for finance, health, math and everyday life. Save and share a calculation only if you choose to.",
  keywords: [
    "calculator",
    "loan calculator",
    "bmi calculator",
    "scientific calculator",
    "finance calculator",
    "health calculator",
  ],
  openGraph: {
    title: "CalcVerse — Beautiful calculators for every domain",
    description:
      "16 fast, private, beautifully designed calculators for finance, health, math and everyday life.",
    type: "website",
    siteName: "CalcVerse",
  },
  twitter: {
    card: "summary_large_image",
    title: "CalcVerse — Beautiful calculators for every domain",
    description:
      "16 fast, private, beautifully designed calculators for finance, health, math and everyday life.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <AuroraBackground />
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <SearchPalette />
        </ThemeProvider>
      </body>
    </html>
  );
}
