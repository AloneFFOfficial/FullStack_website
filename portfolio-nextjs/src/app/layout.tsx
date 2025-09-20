import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio | Chaitanya Lohani",
  description: "Welcome to Chaitanya's Portfolio. Full-Stack Web Developer and Android App Developer",
  keywords: "Chaitanya Lohani, portfolio, Chaitanya, full stack dev, personal portfolio lifecodes, portfolio design, portfolio website, personal portfolio, python developer, javascript, JAVA, Android developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css" />
        <link rel="shortcut icon" href="/favicon.webp" type="image/x-png" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}