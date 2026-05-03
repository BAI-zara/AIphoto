# AgeLens AI

AgeLens AI is a conversion-focused AI age preview landing page built with Next.js 14, Tailwind CSS, and Vercel-first deployment in mind.

## What is included

- Professional white SaaS landing page
- Clear upload photo -> pick age -> generate preview flow
- Drag-and-drop upload box with JPG, PNG, WebP, and 10MB validation
- Age buttons for 20, 40, 60, and 80
- Mock/demo generation when no backend API is connected
- Result card with original image, AI-generated image, download preview, and generate another
- Pricing cards for Free, Unlock, and Plus
- Privacy Policy, Terms of Service, AI Disclosure, and Contact pages
- Footer links required for a more trustworthy ad destination
- Replit API handoff point through `NEXT_PUBLIC_AGE_API_URL`
- Clerk authentication with sign in, sign up, Google/email login support, and user menu
- Server-side usage tracking by Clerk `userId`

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Vercel environment variables

Copy `.env.example` to `.env.local` for local development, and add the same variables in Vercel Project Settings.

```bash
NEXT_PUBLIC_APP_URL=https://your-vercel-domain.vercel.app
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_or_live_...
CLERK_SECRET_KEY=sk_test_or_live_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/#try
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/#try
NEXT_PUBLIC_AGE_API_URL=
```

Leave `NEXT_PUBLIC_AGE_API_URL` empty until the Replit backend is ready. The frontend will keep working with mock/demo output.

## Clerk authentication

This project uses `@clerk/nextjs`.

- Logged-out users can view the landing page.
- Logged-out users must sign in before generating an age preview.
- After sign in or sign up, users return to `/#try`.
- The top-right navigation shows `Sign in` when logged out and the Clerk user menu when logged in.
- Free usage is stored server-side in Clerk user `privateMetadata.ageLensUsage`.

Enable Google login and email login in the Clerk Dashboard for this application. Keep `CLERK_SECRET_KEY` server-side only and never expose it as a `NEXT_PUBLIC_` variable.

## Replit backend connection

The frontend is prepared to call:

```text
https://YOUR-REPLIT-API-DOMAIN/api/age-transform
```

Set this as:

```bash
NEXT_PUBLIC_AGE_API_URL=https://YOUR-REPLIT-API-DOMAIN/api/age-transform
```

The client helper is in `lib/age-transform.ts`:

```ts
async function generateAgeTransform(file, targetAge) {
  const form = new FormData();
  form.append("image", file);
  form.append("target_age", String(targetAge));

  const res = await fetch(
    process.env.NEXT_PUBLIC_AGE_API_URL || "/api/age-transform",
    {
      method: "POST",
      body: form
    }
  );

  if (!res.ok) {
    throw new Error("Generation failed");
  }

  const data = await res.json();
  return data.url;
}
```

In production, Replicate or model provider keys should live only in the Replit backend. Do not put `REPLICATE_API_TOKEN` or any other model secret into frontend `NEXT_PUBLIC_` variables.

## Payments

Payments are intentionally not connected yet. The upgrade modal is present for gating after the free generation is used, but no checkout flow is active.

## Build

```bash
npm run build
```

## Compliance copy

The UI avoids exaggerated claims such as guaranteed accuracy or a real future face. It uses safer wording like "AI-generated age preview", "entertainment purposes", and "results may vary."
