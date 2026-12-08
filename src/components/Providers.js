"use client";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} themes={["light", "dark"]}>
      {children}
      <Toaster richColors closeButton position="top-right" />
    </ThemeProvider>
  );
}