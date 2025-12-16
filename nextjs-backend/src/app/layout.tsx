import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Admin Dashboard",
  description: "Real-time traffic management for Addis Ababa"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


