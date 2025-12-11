import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Test Your Knowledge | Quiz",
  description: "Quiz UI closely matching the provided Figma design."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,500;1,600;1,700&family=Patrick+Hand&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
