import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta["mentions-legales"];

export const Route = createFileRoute("/mentions-legales")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: LegalPage,
});

function LegalPage() {
  return <EditorialPage page={editorialPages["mentions-legales"]} />;
}
