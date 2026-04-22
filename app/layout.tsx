import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Load the Inter font (or Geist if you selected that during setup)
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Malayalam Tutor | AI Pronunciation Platform",
  description: "Master authentic Malayalam pronunciation with an interactive agentic AI tutor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 text-zinc-900 antialiased`}>
        {/* If you add Context Providers (like AuthProvider or QueryClientProvider), 
            they wrap the children here. */}
        {children}
      </body>
    </html>
  );
}