export const dynamic = "force-dynamic";

import { PolicyPage } from "@/components/PolicyPage";

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Privacy"
      title="Privacy Policy"
      intro="This placeholder policy explains how AgeLens AI should present photo handling before the production backend is connected."
      sections={[
        {
          title: "Photo use",
          body: "Uploaded photos are used only to generate the requested AI age preview. Do not upload photos of another person unless you own the image or have that person's permission."
        },
        {
          title: "Accuracy",
          body: "AgeLens AI does not claim that generated results are accurate predictions of a person's past or future appearance. Results are AI-generated and may vary."
        },
        {
          title: "Deletion requests",
          body: "Users can request deletion or contact support by emailing support@agelens.ai. When the Replit backend is connected, production data retention rules should be documented here."
        },
        {
          title: "Third-party processing",
          body: "When a backend API is connected, uploaded images may be sent to the configured processing service only for the requested generation flow. Secret model keys should remain on the backend and must not be exposed in the frontend."
        }
      ]}
    />
  );
}
