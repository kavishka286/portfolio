import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Kavishka Senavirathna — Full-Stack Developer",
  description:
    "Full-Stack Developer specializing in React, Node.js, React Native, and cloud-native solutions. Building seamless, innovative digital experiences.",
  keywords: ["Full-Stack Developer", "React", "Node.js", "React Native", "Sri Lanka", "Software Engineer", "Kavishka Senavirathna"],
  authors: [{ name: "Kavishka Senavirathna" }],
  openGraph: {
    title: "Kavishka Senavirathna — Full-Stack Developer",
    description: "Passionate Full-Stack Developer crafting scalable and intuitive digital solutions for real-world problems.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className={`${inter.className} bg-[#020817] antialiased`}>
        <Navigation />
        {children}
      </body>
    </html>
  )
}
