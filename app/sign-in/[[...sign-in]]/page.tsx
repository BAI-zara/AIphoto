export const dynamic = "force-dynamic";

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md">
        <a
          href="/"
          className="mb-6 block text-center text-lg font-black text-ink"
        >
          AgeLens AI
        </a>
        <SignIn
          signUpUrl="/sign-up"
          fallbackRedirectUrl="/#try"
          forceRedirectUrl="/#try"
          appearance={{
            elements: {
              cardBox: "shadow-soft",
              formButtonPrimary: "bg-primary hover:bg-[#5558e6]"
            }
          }}
        />
      </div>
    </main>
  );
}
