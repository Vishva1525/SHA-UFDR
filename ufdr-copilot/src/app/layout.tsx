import type { Metadata } from "next";
import "./globals.css";
import { ThemeRegistry } from "@/providers/ThemeRegistry";
import { HeaderBar } from "@/components/HeaderBar";
import HTTPSEnforcer from "@/components/HTTPSEnforcer";
import TamperAlert from "@/components/TamperAlert";

export const metadata: Metadata = {
  title: "UFDR Copilot",
  description: "AI-driven forensic assistant for Investigating Officers",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <HTTPSEnforcer />
        <TamperAlert />
        <ThemeRegistry>
          <HeaderBar />
          <main
            style={{
              minHeight: "calc(100dvh - 64px)",
              backgroundColor: "#0B132B",
              color: "#E0E0E0",
              padding: "1.5rem",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            {children}
          </main>
        </ThemeRegistry>
      </body>
    </html>
  );
}
