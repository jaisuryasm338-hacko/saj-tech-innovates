import { createFileRoute } from "@tanstack/react-router";

import { ContactPage, getPageMeta, SajTechLayout } from "@/components/saj-tech-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: getPageMeta(
      "Contact SAJ TECH | Let’s build something that matters",
      "Get in touch with SAJ TECH to discuss AI, automation, custom software, digital products, or a new project.",
    ),
  }),
  component: ContactRoute,
});

function ContactRoute() {
  return (
    <SajTechLayout>
      <ContactPage />
    </SajTechLayout>
  );
}