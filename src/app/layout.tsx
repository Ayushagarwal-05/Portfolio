import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Ayush Agarwal — AI & Full-Stack Developer",
  description:
    "CS undergraduate building applied AI systems across generative AI, computer vision, and full-stack engineering — from a production cattle-biometric identification pipeline to deployed hackathon products (Top 10, SIH 2024).",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Ayush Agarwal — AI & Full-Stack Developer",
    description:
      "Applied AI systems, computer vision pipelines, and full-stack web products.",
    type: "profile",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark-mint"
      suppressHydrationWarning
      style={
        {
          "--font-space-grotesk": "'Space Grotesk', system-ui, sans-serif",
          "--font-mono": "'JetBrains Mono', ui-monospace, monospace",
        } as React.CSSProperties
      }
    >
      <body>
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
