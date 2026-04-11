import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "DevStack — Every New Dev Tool, All in One Place",
  description:
    "Automatically discovered, curated, and reviewed developer tools from Product Hunt, GitHub, Hacker News & more.",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0a2540] text-white" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
