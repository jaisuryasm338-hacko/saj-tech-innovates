import { createFileRoute } from "@tanstack/react-router";

import { AboutPage, getPageMeta, SajTechLayout } from "@/components/saj-tech-site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: getPageMeta(
      "About SAJ TECH | People-first digital engineering",
      "Learn about SAJ TECH’s people-first approach to practical innovation, software engineering, and digital products.",
    ),
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <SajTechLayout>
      <AboutPage />
    </SajTechLayout>
  );
}