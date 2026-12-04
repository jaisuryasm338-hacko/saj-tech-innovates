import { createFileRoute } from "@tanstack/react-router";

import { getPageMeta, SajTechLayout, ServicesPage } from "@/components/saj-tech-site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: getPageMeta(
      "AI, automation & software services | SAJ TECH",
      "Explore SAJ TECH’s AI and automation services, responsive websites, custom applications, and product development.",
    ),
  }),
  component: ServicesRoute,
});

function ServicesRoute() {
  return (
    <SajTechLayout>
      <ServicesPage />
    </SajTechLayout>
  );
}