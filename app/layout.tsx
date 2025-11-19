import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Word Search Puzzles | Find, Learn, and Play",
  description:
    "Enjoy beautiful, browser-based word search puzzles. Play by theme, difficulty, or daily challenge.",
  metadataBase: new URL("https://agentic-c5197cf4.vercel.app"),
  openGraph: {
    title: "Word Search Puzzles | Find, Learn, and Play",
    description:
      "Enjoy beautiful, browser-based word search puzzles. Play by theme, difficulty, or daily challenge.",
    url: "https://agentic-c5197cf4.vercel.app",
    siteName: "Word Search",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Word Search Puzzles | Find, Learn, and Play",
    description:
      "Enjoy beautiful, browser-based word search puzzles. Play by theme, difficulty, or daily challenge.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="site-wrapper">
          <header className="site-header">
            <div className="container header-inner">
              <div className="brand">
                <span className="logo">WS</span>
                <span className="brand-text">Word Search</span>
              </div>
              <nav className="nav">
                <a className="nav-link" href="#features">Features</a>
                <a className="nav-link" href="#themes">Themes</a>
                <a className="nav-link" href="#cta">Play</a>
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <p>? {new Date().getFullYear()} Word Search. All rights reserved.</p>
              <div className="footer-links">
                <a href="#" aria-label="Privacy Policy">Privacy</a>
                <a href="#" aria-label="Terms of Service">Terms</a>
                <a href="#" aria-label="Contact">Contact</a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
