import "./globals.css";
import { cloudifyUrl } from "../lib/cloudify";

export const metadata = {
  title: "Faizi Ahmed Portfolio",
  description: "Full-Stack Web Developer Portfolio",
  icons: {
    icon: cloudifyUrl("/assets/FAIZI_LOGO.webp"),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
