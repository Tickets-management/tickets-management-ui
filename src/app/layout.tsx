import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Footer } from "@/components/ui/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tapakila - Event Ticketing System",
  description: "Book tickets for the most exciting events in your city",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-primary">
                Tapakila
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link
                  href="/events"
                  className="text-foreground hover:text-primary transition"
                >
                  Evenement
                </Link>
                <Link
                  href="/about"
                  className="text-foreground hover:text-primary transition"
                >
                  A propos
                </Link>
                <Link
                  href="/contact"
                  className="text-foreground hover:text-primary transition"
                >
                  Contact
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="text-foreground hover:text-primary transition"
              >
                Connexion
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
              >
                Inscription
              </Link>
            </div>
          </div>
        </nav>
        <div className="pt-16">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
