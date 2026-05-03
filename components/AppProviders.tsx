"use client";

import { ClerkProvider } from "@clerk/nextjs";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/#try"
      signUpFallbackRedirectUrl="/#try"
      appearance={{
        variables: {
          colorPrimary: "#6366F1",
          colorText: "#111827",
          borderRadius: "0.75rem"
        }
      }}
    >
      {children}
    </ClerkProvider>
  );
}
