import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campus Events",
  description: "Upcoming events on campus",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container header-inner">
            <Link href="/" className="logo">
              Campus Events
            </Link>
            <nav className="nav">
              <Link href="/">Home</Link>
              <Link href="/events">Events</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </header>

        <main className="container main">{children}</main>

        <footer className="footer">
          <div className="container">
            <p>Name: Asheer Hadayat | Reg No: SP24-BCS-020</p>
            <p>CSC337 Advanced Web Technologies, Assignment 3</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
