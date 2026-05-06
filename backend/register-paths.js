const Module = require("module");
const path = require("path");

const aliases = {
  "@application": "application",
  "@domain": "domain",
  "@infrastructure": "infrastructure",
  "@presentation": "presentation",
  "@shared": "shared",
};

const originalResolveFilename = Module._resolveFilename;

Module._resolveFilename = function resolveAlias(request, parent, isMain, options) {
  for (const [alias, target] of Object.entries(aliases)) {
    if (request === alias || request.startsWith(`${alias}/`)) {
      const relativePath = request.slice(alias.length).replace(/^\//, "");
      const resolvedPath = path.join(__dirname, "dist", target, relativePath);
      return originalResolveFilename.call(this, resolvedPath, parent, isMain, options);
    }
  }

  return originalResolveFilename.call(this, request, parent, isMain, options);
};
