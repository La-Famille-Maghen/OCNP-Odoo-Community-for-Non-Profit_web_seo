import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta["evenements-boutique"];

export const Route = createFileRoute("/fonctionnalites_/evenements-boutique")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: EventsPage,
});

function EventsPage() {
  return <EditorialPage page={editorialPages["evenements-boutique"]} />;
}
