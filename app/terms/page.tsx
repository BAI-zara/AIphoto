export const dynamic = "force-dynamic";

import { PolicyPage } from "@/components/PolicyPage";

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Terms"
      title="Terms of Service"
      intro="These basic terms set expectations for using AgeLens AI as an AI-generated entertainment product."
      sections={[
        {
          title: "Image permissions",
          body: "Users must own or have permission to upload images. You are responsible for ensuring that your uploads do not violate another person's privacy, publicity, or intellectual property rights."
        },
        {
          title: "Entertainment use",
          body: "AI-generated age previews are provided for entertainment purposes only. AgeLens AI does not guarantee accuracy, realism, identity preservation, or any particular result."
        },
        {
          title: "User responsibility",
          body: "Users are responsible for how they use, share, or download generated images. Do not use outputs in a misleading, harmful, illegal, or privacy-infringing way."
        },
        {
          title: "Service changes",
          body: "Features, pricing, and generation availability may change as the product moves from mock previews to a connected backend service."
        }
      ]}
    />
  );
}
