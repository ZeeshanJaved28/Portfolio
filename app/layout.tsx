import type React from "react";
import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "@/components/ui/sonner";
import { ScrollReveal } from "@/components/scroll-reveal";

const inter = Inter({ subsets: ["latin"] });

// Base path for GitHub Pages deployment
const basePath = process.env.NODE_ENV === "production" ? "/Portfolio" : "";
const siteUrl = "https://zeeshanjaved28.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Zeeshan Javed - Software Engineer | Full-Stack AI Developer | Cybersecurity",
    template: "%s | Zeeshan Javed",
  },
  description:
    "Jr. Software Engineer with 1+ year of experience in full-stack web development and AI-powered applications. Skilled in Python, JavaScript, TypeScript, React, Next.js, PHP, Laravel, Generative AI, Machine Learning, LLMs, and RAG. Also trained in Cybersecurity and interested in secure software development. Based in Karachi, Pakistan.",
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "Full-Stack AI Developer",
    "Full-Stack Web Developer",
    "AI Developer",
    "Generative AI",
    "Machine Learning",
    "Cybersecurity",
    "Python Developer",
    "JavaScript Developer",
    "TypeScript",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "PHP Developer",
    "Laravel Developer",
    "FastAPI",
    "Large Language Models",
    "LLM",
    "Retrieval-Augmented Generation",
    "RAG",
    "Hugging Face",
    "Secure Software Development",
    "Karachi Pakistan",
  ],
  authors: [{ name: "Zeeshan Javed" }],
  creator: "Zeeshan Javed",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteUrl}${basePath}/`,
    title:
      "Zeeshan Javed - Software Engineer | Full-Stack AI Developer | Cybersecurity",
    description:
      "Building modern full-stack applications and AI-powered solutions with expertise in Generative AI, Machine Learning, and an interest in Cybersecurity.",
    siteName: "Zeeshan Javed Portfolio",
    images: [
      {
        url: `${basePath}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Zeeshan Javed Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Zeeshan Javed - Software Engineer | Full-Stack AI Developer | Cybersecurity",
    description:
      "Software Engineer specializing in Full-Stack Development, Generative AI, Machine Learning, and exploring Cybersecurity.",
    images: [`${basePath}/og-image.jpg`],
  },
  icons: {
    icon: [
      { url: `${basePath}/zj-icon.png`, type: "image/png", sizes: "256x256" },
    ],
    apple: `${basePath}/zj-icon.png`,
  },
  manifest: `${basePath}/site.webmanifest`,
};

export const viewport: Viewport = {
  themeColor: "#22223b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body
        className={`${inter.className} flex min-h-screen flex-col`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SiteHeader />
          <div className="flex-1 pt-16">{children}</div>
          <SiteFooter />
          <ScrollReveal />
          <Toaster position="top-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
