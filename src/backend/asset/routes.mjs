import browserAssetRoutes from "./browser-asset-routes.mjs";
import pageRoutes from "./page-routes.mjs";

const routes = [...Object.keys(pageRoutes), ...Object.keys(browserAssetRoutes)];

export default function registerAssetRoutes(server, handler) {
  for (const route of routes) server.all(route, handler);
}
