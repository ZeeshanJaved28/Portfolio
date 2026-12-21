import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const inter = Inter({ subsets: ["latin"] })

// Base path for GitHub Pages deployment
const basePath = process.env.NODE_ENV === 'production' ? '/Portfolio' : ''

export const metadata = {
  title: "Zeeshan Javed - Software Engineer | Full-Stack AI Developer | Cybersecurity",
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
    "Karachi Pakistan"
  ],
  authors: [{ name: "Zeeshan Javed" }],
  creator: "Zeeshan Javed",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zeeshanjaved.com",
    title: "Zeeshan Javed | Software Engineer & AI Developer",
    description:
      "Building modern full-stack applications and AI-powered solutions with expertise in Generative AI, Machine Learning, and an interest in Cybersecurity.",
    siteName: "Zeeshan Javed Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeeshan Javed | Software Engineer & AI Developer",
    description:
      "Software Engineer specializing in Full-Stack Development, Generative AI, Machine Learning, and exploring Cybersecurity.",
  },
  icons: {
    icon: [
      // Next.js automatically serves favicon.ico from app directory
      // For GitHub Pages with basePath, we need to reference it correctly
      { url: `${basePath}/favicon.ico`, sizes: "any" },
      { url: `${basePath}/zj-icon.ico`, sizes: "any", type: "image/x-icon" },
    ],
    apple: `${basePath}/zj-icon.ico`,
    shortcut: `${basePath}/favicon.ico`,
  },
  manifest: `${basePath}/site.webmanifest`,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <SiteHeader />
          <main className="pt-16">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}