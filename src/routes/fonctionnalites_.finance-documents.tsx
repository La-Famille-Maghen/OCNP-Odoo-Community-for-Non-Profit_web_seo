import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta["finance-documents"];

export const Route = createFileRoute("/fonctionnalites_/finance-documents")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: FinancePage,
});

function FinancePage() {
  return <EditorialPage page={editorialPages["finance-documents"]} />;
}
