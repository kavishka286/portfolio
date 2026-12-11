import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { ThemeProvider } from "@/components/theme-provider";
const url = "https://portfolio-w89k.vercel.app";
const title = "Kavishka Senavirathna | Software Engineer & Backend Developer";
const description =
  "Software Engineer in Sri Lanka specializing in C#, ASP.NET Core, REST APIs and full-stack development. Explore enterprise experience, independent healthcare software and computer vision research.";
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  authors: [{ name: "Kavishka Senavirathna" }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Kavishka Senavirathna — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social-preview.png"],
  },
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : { index: true, follow: true },
};
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kavishka Senavirathna",
  url,
  jobTitle: "Software Engineer",
  image: `${url}/images/kavishka-professional.jpg`,
  sameAs: [
    "https://github.com/kavishka286",
    "https://www.linkedin.com/in/senavirathna/",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sri Lanka Institute of Information Technology",
  },
  knowsAbout: [
    "C#",
    "ASP.NET Core",
    "Software Engineering",
    "REST APIs",
    "Database Design",
    "Healthcare Software",
    "Computer Vision",
  ],
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Navigation />
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
