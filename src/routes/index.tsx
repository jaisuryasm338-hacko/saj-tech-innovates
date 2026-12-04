import { createFileRoute } from "@tanstack/react-router";

import { getPageMeta, HomePage, SajTechLayout } from "@/components/saj-tech-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: getPageMeta(
      "SAJ TECH | Innovating Today. Engineering Tomorrow.",
      "Discover SAJ TECH’s AI and automation services, custom software, and purpose-led digital products.",
    ),
  }),
  component: HomeRoute,
});

function HomeRoute() {
  return (
    <SajTechLayout>
      <HomePage />
    </SajTechLayout>
  );
}
