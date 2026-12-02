import { readFile } from "node:fs/promises";
import resolveAssetPath from "./path-policy.mjs";
import readAsset from "./reader.mjs";

export default function readRouteAsset(route, { publicRoot, buildRoot, read = readFile }) {
  if (route === null) return Promise.resolve(null);

  const roots = { public: publicRoot, build: buildRoot };
  const root = roots[route?.root];
  if (typeof root !== "string" || typeof route.file !== "string")
    throw new TypeError("asset route must include a configured root and file");

  const assetPath = resolveAssetPath(root, route.file);
  return readAsset(assetPath, read);
}
