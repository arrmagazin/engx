import { launchVibeDevToolsClientApp } from "vibetron/client";
import { launchBook } from "../../libs/arrmatura-books";
import components from "./index.xml";
import pkg from "./package.json";
import project from "./project.json";
import glossary from "./www/glossary.json";

const { author, copyright, description, displayName, keywords, name } = pkg;
const logo = "/favicon.svg";
const {
  storeUrl,
  version,
  repository: { url: repoUrl },
} = pkg;

const app = { id: name, name: displayName, logo, version, description, author, keywords, copyright, storeUrl, repoUrl };

const book = {
  indexUrl: "/index.json",
  docUrl: "/docs/*",
  scope: "docs",
};

launchBook({ app, book, glossary, components });

// Beside the book, not in it: the hot reload relaunches the book and keeps the vibe DevTools. Inert off localhost.
launchVibeDevToolsClientApp({ port: project.vibePort });
