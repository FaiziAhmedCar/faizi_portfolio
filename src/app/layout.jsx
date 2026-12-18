import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { cloudifyUrl } from "../lib/cloudify";
import { getSiteUrl, SITE_DESCRIPTION, SITE_TITLE } from "../lib/seo";

const generalSans = localFont({
  src: [
    { path: "./fonts/GeneralSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/GeneralSans-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-general-sans",
  fallback: ["system-ui", "sans-serif"],
});

const siteUrl = getSiteUrl();
const title = SITE_TITLE;
const description = SITE_DESCRIPTION;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Faizi Ahmed",
  },
  description,
  keywords: [
    "Faizi Ahmed",
    "Faizi Ahmed Portfolio",
    "Full-Stack Web Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React.js Developer",
    "Node.js Developer",
    "MongoDB Developer",
    "Three.js Portfolio",
    "Web Developer India",
    "Team Lead Software Developer",
    "Freelance Full Stack Developer",
  ],
  authors: [{ name: "Faizi Ahmed", url: "https://github.com/FaiziAhmedCar" }],
  creator: "Faizi Ahmed",
  publisher: "Faizi Ahmed",
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Faizi Ahmed Portfolio",
    title,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Faizi Ahmed - Full-Stack Web Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: cloudifyUrl("/assets/FAIZI_LOGO.webp"),
    apple: cloudifyUrl("/assets/FAIZI_LOGO.webp"),
  },
};

export const viewport = {
  themeColor: "#010103",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={generalSans.variable}>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
