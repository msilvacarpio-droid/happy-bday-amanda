import type { Metadata } from "next";
import "./globals.css";

import {
  Great_Vibes,
  Playfair_Display,
  Bangers, 
  Lilita_One,
} from "next/font/google";

const lilita = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-lilita",
});


const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-elegant",
});

const bangers = Bangers({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bangers",
});

export const metadata: Metadata = {
  title: "Happy Birthday Amanda",
  description: "Birthday surprise",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`
          ${greatVibes.variable}
          ${playfair.variable}
          ${bangers.variable}
          ${lilita.variable}
        `}
      >
        {children}
      </body>
    </html>
  );
}