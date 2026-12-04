import { createFileRoute } from "@tanstack/react-router";

import { getPageMeta, ProcessPage, SajTechLayout } from "@/components/saj-tech-site";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: getPageMeta(
      "Technology & development process | SAJ TECH",
      "See how SAJ TECH combines React, TypeScript, Tailwind CSS, and a collaborative process to build purposeful digital products.",
    ),
  }),
  component: ProcessRoute,
});

function ProcessRoute() {
  return (
    <SajTechLayout>
      <ProcessPage />
    </SajTechLayout>
  );
}