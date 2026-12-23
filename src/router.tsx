import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({
    routeTree,
    // Links point straight to the directory URLs served by GitHub Pages (no 301).
    trailingSlash: "always",
    scrollRestoration: true,
  });
