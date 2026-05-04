import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WP Shield — Daily WordPress Security Scans",
  description: "Automated daily security scans for WordPress sites. Detect plugin vulnerabilities and malware before they cause damage."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0266a9e3-7d37-49ac-b00c-b1b24e9a0dd1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
