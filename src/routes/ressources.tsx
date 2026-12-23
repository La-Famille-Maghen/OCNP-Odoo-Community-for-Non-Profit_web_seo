import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta.ressources;

export const Route = createFileRoute("/ressources")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: ResourcesPage,
});

function ResourcesPage() {
  return <EditorialPage page={editorialPages.ressources} />;
}
