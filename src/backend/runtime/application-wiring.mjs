import registerApiExampleRoutes from "../api-example/routes.mjs";
import registerWebRoutes from "../http.mjs";
import createWebServer from "../server.mjs";
import createShutdownHook from "../shutdown.mjs";
import registerStatusRoutes from "../status-routes.mjs";
import registerNotFoundHandler from "../not-found.mjs";

export const applicationDependencies = {
  createServer: createWebServer,
  registerWebRoutes,
  registerApiExampleRoutes,
  registerNotFoundHandler,
  createShutdownHook,
  registerStatusRoutes,
};
