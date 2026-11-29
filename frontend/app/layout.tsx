import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin", "latin-ext"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "agustinmarquez.dev",
  description: "Portfolio de Agustín Márquez",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${schibsted.variable} ${jetbrains.variable}`}
      style={{ colorScheme: "dark" }}
    >
      <body className="antialiased" style={{ background: "#0b0d10", color: "#e8eaed" }}>
        {children}
      </body>
    </html>
  );
}
