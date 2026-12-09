import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { localeBootScript } from "@/i18n/config";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/** GoHighLevel brand typeface */
const poppins = Poppins({
  variable: "--font-ghl",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteTitle = "Kalid Muhumed | Computer Engineer & Fullstack Developer";
const siteDescription =
  "Portfolio for Kalid Muhumed, computer engineer and fullstack developer focused on automation, clean interfaces, and reliable systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kalidmuhumed.se"),
  title: siteTitle,
  description: siteDescription,
  // Link previews (LinkedIn, Slack, iMessage). The image is app/opengraph-image.tsx.
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Kalid Muhumed",
    title: siteTitle,
    description: siteDescription,
    locale: "sv_SE",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  icons: {
    icon: "/favicon.svg?v=1",
    apple: "/favicon.svg?v=1",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sv"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${poppins.variable} h-full antialiased`}
      // The boot script may set lang and a pending flag before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
      </head>
      <body
        className="min-h-full flex flex-col bg-background text-foreground font-sans"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          {/* Pages are built at deploy time, so this is the year of the last deploy. */}
          <Footer year={new Date().getFullYear()} />
        </LanguageProvider>
      </body>
    </html>
  );
}
