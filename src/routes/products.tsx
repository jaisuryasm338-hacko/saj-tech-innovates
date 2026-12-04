import { createFileRoute } from "@tanstack/react-router";

import { getPageMeta, ProductsPage, SajTechLayout } from "@/components/saj-tech-site";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: getPageMeta(
      "Digital products | Smart Retail Billing, SpendWise & VisionAid",
      "Meet SAJ TECH products for retail billing, personal finance, and more accessible everyday experiences.",
    ),
  }),
  component: ProductsRoute,
});

function ProductsRoute() {
  return (
    <SajTechLayout>
      <ProductsPage />
    </SajTechLayout>
  );
}