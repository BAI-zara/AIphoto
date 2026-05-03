"use client";

import { useEffect, useState } from "react";
import { UserButton, useClerk, useUser } from "@clerk/nextjs";

export function AuthNav() {
  const [hasMounted, setHasMounted] = useState(false);
  const { openSignIn } = useClerk();
  const { isSignedIn } = useUser();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (hasMounted && isSignedIn) {
    return (
      <UserButton
        afterSignOutUrl="/"
        appearance={{
          elements: {
            avatarBox: "h-10 w-10"
          }
        }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() =>
        openSignIn({
          fallbackRedirectUrl: "/#try",
          forceRedirectUrl: "/#try"
        })
      }
      className="focus-ring rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
    >
      Sign in
    </button>
  );
}
