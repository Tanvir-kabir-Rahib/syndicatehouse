"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "!rounded-2xl !border-subtle !bg-[var(--card-solid)] !text-[var(--foreground)] !shadow-2xl",
        }}
      />
    </ThemeProvider>
  );
}
