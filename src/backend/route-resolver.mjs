import routes from "./asset/routes.mjs";

export default function resolveRoute(path) {
  return routes[path] ?? null;
}
