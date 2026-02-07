import type { Metadata } from "next";
import "./globals.css";
import ThemeWrapper from "./ThemeWrapper";

export const metadata: Metadata = {
  title: "KAL Fashion | Ethiopia",
  description: "Bespoke Men's and Women's Luxury Wear",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <ThemeWrapper>
          {children}
        </ThemeWrapper>
      </body>
    </html>
  );
}