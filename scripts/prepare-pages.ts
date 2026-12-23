import { cp, rm } from "node:fs/promises";
import { checkPages } from "./check-pages";

// Never upload the server bundle: Pages serves only this validated static directory.
await rm("dist/pages", { recursive: true, force: true });
await cp("dist/client", "dist/pages", { recursive: true });
await checkPages();
