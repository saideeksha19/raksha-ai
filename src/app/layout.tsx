import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raksha AI — When Every Second Matters",
  description:
    "Intelligent emergency preparedness and response platform: contextual guidance, offline-first safety resources, and human-controlled response workflows.",
  applicationName: "Raksha AI",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 rounded bg-emergency px-3 py-2 text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
