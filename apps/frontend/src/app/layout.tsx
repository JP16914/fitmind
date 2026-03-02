import "./globals.css";
import AppProviders from "@/components/providers/AppProviders";
import { AppShell } from "@/components/layout/AppShell";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = { 
  title: "FitMind", 
  description: "Your mindful healthy lifestyle companion" 
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppProviders>
          <AppShell>
            {children}
          </AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
