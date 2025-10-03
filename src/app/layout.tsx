import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Button } from "@/components/ui/button";
import { Brain, Stethoscope, Home } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MasarAI - Clinical Intelligence Platform",
  description: "AI-powered clinical intelligence platform for pediatric rehabilitation therapists. Analyze session notes, track progress, and get evidence-based therapy recommendations.",
  keywords: ["MasarAI", "Clinical Intelligence", "Pediatric Therapy", "Rehabilitation", "AI Healthcare", "Therapy Analysis"],
  authors: [{ name: "MasarAI Team" }],
  openGraph: {
    title: "MasarAI - Clinical Intelligence Platform",
    description: "AI-powered platform for pediatric rehabilitation therapists",
    url: "https://masarai.com",
    siteName: "MasarAI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MasarAI - Clinical Intelligence Platform",
    description: "AI-powered platform for pediatric rehabilitation therapists",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/" className="flex items-center space-x-2">
                  <Brain className="h-8 w-8 text-blue-600" />
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">MasarAI</h1>
                    <p className="text-xs text-gray-500">Clinical Intelligence</p>
                  </div>
                </Link>
              </div>
              
              <nav className="flex items-center space-x-4">
                <Link href="/">
                  <Button variant="ghost" size="sm">
                    <Home className="h-4 w-4 mr-2" />
                    Patients
                  </Button>
                </Link>
                <Link href="/analytics">
                  <Button variant="ghost" size="sm">
                    <Stethoscope className="h-4 w-4 mr-2" />
                    Analytics
                  </Button>
                </Link>
              </nav>
            </div>
          </div>
        </header>
        
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        
        <footer className="border-t bg-white mt-16">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center text-sm text-gray-600">
              <p>&copy; 2024 MasarAI. Clinical Intelligence Platform for Pediatric Rehabilitation.</p>
              <p className="mt-1">Designed to help therapists provide better care through AI-powered insights.</p>
            </div>
          </div>
        </footer>
        
        <Toaster />
      </body>
    </html>
  );
}
