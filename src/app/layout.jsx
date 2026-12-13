import "./globals.css";

export const metadata = {
  title: "Faizi Ahmed Portfolio",
  description: "Full-Stack Web Developer Portfolio",
  icons: {
    icon: "/assets/FAIZI_LOGO.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
