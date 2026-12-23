import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta.gouvernance;

export const Route = createFileRoute("/gouvernance")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: GovernancePage,
});

function GovernancePage() {
  return <EditorialPage page={editorialPages.gouvernance} />;
}
