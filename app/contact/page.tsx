export const dynamic = "force-dynamic";

import { PolicyPage } from "@/components/PolicyPage";

export default function ContactPage() {
  return (
    <PolicyPage
      eyebrow="Contact"
      title="Contact"
      intro="For support, deletion requests, privacy questions, or product questions, contact AgeLens AI."
      sections={[
        {
          title: "Support email",
          body: "Email support@agelens.ai for help with account, billing, deletion, or privacy requests."
        },
        {
          title: "Backend status",
          body: "The frontend is ready for Vercel deployment and will later connect to the Replit API endpoint configured with NEXT_PUBLIC_AGE_API_URL."
        }
      ]}
    />
  );
}
