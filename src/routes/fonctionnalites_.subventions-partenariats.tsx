import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta["subventions-partenariats"];

export const Route = createFileRoute("/fonctionnalites_/subventions-partenariats")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: GrantsPage,
});

function GrantsPage() {
  return <EditorialPage page={editorialPages["subventions-partenariats"]} />;
}
