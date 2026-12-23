import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/editorial-page";
import { editorialPages } from "@/lib/editorial-pages";
import { pageMeta } from "@/lib/page-meta";
import { createPageHead } from "@/lib/seo";

const meta = pageMeta.confidentialite;

export const Route = createFileRoute("/confidentialite")({
  staticData: { sitemap: true },
  head: () => createPageHead(meta.seoTitle, meta.seoDescription, meta.path),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <EditorialPage page={editorialPages.confidentialite} />;
}
