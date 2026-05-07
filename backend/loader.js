import { pathToFileURL } from "url";
import { resolve as pathResolve } from "path";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = pathResolve(__filename, "..");

const tsconfig = JSON.parse(
  readFileSync(pathResolve(__dirname, "tsconfig.json"), "utf-8"),
);
const paths = tsconfig.compilerOptions.paths;
const baseUrl = tsconfig.compilerOptions.baseUrl || "./";

export async function resolve(specifier, context, nextResolve) {
  // Handle path aliases
  for (const [alias, mappings] of Object.entries(paths)) {
    const aliasPattern = alias.replace("*", "");
    if (specifier.startsWith(aliasPattern)) {
      const remaining = specifier.slice(aliasPattern.length);
      const targetPath = mappings[0].replace("*", remaining);
      const resolvedPath = pathResolve(baseUrl, targetPath);
      specifier = pathToFileURL(resolvedPath).href;
      break;
    }
  }

  // Handle missing extensions for relative and absolute imports
  if (specifier.startsWith(".") || specifier.startsWith("/") || specifier.includes("://")) {
    try {
      return await nextResolve(specifier, context);
    } catch (e) {
      // Try with .js
      try {
        return await nextResolve(specifier + ".js", context);
      } catch (e2) {
        // Try with /index.js
        try {
          return await nextResolve(specifier + "/index.js", context);
        } catch (e3) {
          // Fall through to original
        }
      }
    }
  }

  return nextResolve(specifier, context);
}

