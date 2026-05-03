export const dynamic = "force-dynamic";

import { PolicyPage } from "@/components/PolicyPage";

export default function AiDisclosurePage() {
  return (
    <PolicyPage
      eyebrow="AI Disclosure"
      title="AI Disclosure"
      intro="AgeLens AI uses AI-generated or AI-modified imagery. This page explains the limits of the output."
      sections={[
        {
          title: "Generated images",
          body: "Images produced by AgeLens AI are AI-generated or AI-modified based on the uploaded photo and selected target age."
        },
        {
          title: "Possible inaccuracies",
          body: "Results may be inaccurate, unrealistic, incomplete, or inconsistent. They should not be treated as a real prediction of a person's appearance."
        },
        {
          title: "Restricted decisions",
          body: "Do not use generated outputs for identity verification, legal decisions, medical decisions, financial decisions, or other high-impact uses."
        },
        {
          title: "Clear labeling",
          body: "Generated previews should be labeled as AI-generated when displayed, downloaded, or shared."
        }
      ]}
    />
  );
}
