import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3, JetBrains_Mono } from "next/font/google";
import "highlight.js/styles/github-dark.css";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700", "900"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Personal Blog - Thoughts on Code & Design",
    template: "%s | Personal Blog",
  },
  description: "A personal blog featuring articles on web development, design, and creative coding.",
  keywords: ["blog", "web development", "design", "programming", "Next.js", "React"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourdomain.com",
    siteName: "Personal Blog",
    title: "Personal Blog - Thoughts on Code & Design",
    description: "A personal blog featuring articles on web development, design, and creative coding.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Personal Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Blog - Thoughts on Code & Design",
    description: "A personal blog featuring articles on web development, design, and creative coding.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${sourceSans.variable} ${jetbrainsMono.variable} antialiased flex flex-col min-h-screen bg-stone-50 text-stone-900`}
      >
        <div className="flex-1 flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
