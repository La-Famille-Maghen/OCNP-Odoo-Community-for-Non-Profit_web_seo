# Site public OCNP — https://ocnp.maghen.org

Site français de présentation d'OCNP (Outil Collaboratif Numérique Partagé, basé sur Odoo Community 19) : 21 pages prérendues (TanStack Start, React), sans
serveur applicatif, compte ni stockage de formulaire.

Ce dépôt est le sous-module `web_seo/` du dépôt principal
[OCNP-Odoo-Community-for-Non-Profit](https://github.com/La-Famille-Maghen/OCNP-Odoo-Community-for-Non-Profit),
où se suivent la documentation, la feuille de route et les tickets. Pour récupérer les deux :

```sh
git clone --recurse-submodules https://github.com/La-Famille-Maghen/OCNP-Odoo-Community-for-Non-Profit.git
```

## Développer et contrôler

Avec Bun 1.4.5 (ou `npx bun@1.4.5` s'il n'est pas installé) :

```sh
bun install --frozen-lockfile
bun run dev
bun run lint
bun run typecheck
bun run test --maxWorkers=2
bun run build:pages    # export statique contrôlé dans dist/pages
```

Le workflow [`verifier.yml`](.github/workflows/verifier.yml) rejoue ces contrôles à chaque push sur
`main` et à chaque demande de fusion.

## Publication

**Un push dans ce dépôt ne publie rien.** Le site est publié par le
[workflow du dépôt principal](https://github.com/La-Famille-Maghen/OCNP-Odoo-Community-for-Non-Profit/blob/main/.github/workflows/deploy.yml),
quand son pointeur vers ce dépôt change :

```sh
# dans web_seo/
git switch main        # après un clone neuf, le sous-module est « détaché »
git add -A
git commit
git push

# puis à la racine du dépôt principal
git add web_seo
git commit
git push               # publie
```

DNS : CNAME `ocnp` vers `la-famille-maghen.github.io`, en « DNS only ».

## Organisation

- Les textes sont des données (`src/lib/content.ts`, `editorial-pages.ts`, `feature-catalog.ts`) :
  une correction se fait à un seul endroit. Titres et descriptions sont dans `page-meta.ts`.
- Seul `dist/pages` est publié : des fichiers statiques, sans serveur.
- `public/img/captures/` : écrans de la base d'exemple du dépôt principal (`distribution/`, option
  `--demo`), en 640 et 1280 pixels de large. À refaire quand ces écrans changent.
- `src/lib/proofs.json` alimente la page « Où en est chaque fonction ». Il est **généré** par
  `python scripts/preuves_site.py`, à la racine du dépôt principal, à partir du rapport de
  l’essai sur base vierge : ne pas le modifier à la main. `--check` signale qu’il est périmé.
- `src/lib/diagnostic.ts` relie les besoins de la page « Par où commencer » au catalogue et aux
  parcours essayés, par leurs titres ; les tests échouent si l’un d’eux change.
- `src/routeTree.gen.ts` est produit par la construction : ne pas le modifier à la main.
