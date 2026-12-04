import { createFileRoute } from "@tanstack/react-router";

import { getPageMeta, ProjectsPage, SajTechLayout } from "@/components/saj-tech-site";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: getPageMeta(
      "Projects | HelpLink, StartupForge AI & NGO Awareness",
      "Explore SAJ TECH projects focused on community support, entrepreneurship, and nonprofit awareness.",
    ),
  }),
  component: ProjectsRoute,
});

function ProjectsRoute() {
  return (
    <SajTechLayout>
      <ProjectsPage />
    </SajTechLayout>
  );
}