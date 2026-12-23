import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta.documentation;

export const Route = createFileRoute("/documentation")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: DocumentationPage,
});

function DocumentationPage() {
  return <EditorialPage page={editorialPages.documentation} />;
}
