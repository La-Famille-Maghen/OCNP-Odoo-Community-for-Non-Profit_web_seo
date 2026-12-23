import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta["benevolat-stages"];

export const Route = createFileRoute("/fonctionnalites_/benevolat-stages")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: VolunteersPage,
});

function VolunteersPage() {
  return <EditorialPage page={editorialPages["benevolat-stages"]} />;
}
