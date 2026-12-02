import { expect, jest, test } from "@jest/globals";
import installOfflineShell from "../../../src/frontend/service/worker.mjs";

function createScope() {
  const listeners = new Map();
  const cacheNames = new Set([
    "web-template-shell-v0",
    "web-template-shell-v1",
    "another-app-offline-cache",
  ]);
  const cache = {
    addAll: jest.fn().mockResolvedValue(undefined),
    put: jest.fn(),
  };
  return {
    addEventListener: (name, callback) => listeners.set(name, callback),
    listeners,
    caches: {
      open: jest.fn().mockResolvedValue(cache),
      shell: cache,
      keys: jest.fn().mockImplementation(async () => [...cacheNames]),
      delete: jest.fn().mockImplementation(async (name) => cacheNames.delete(name)),
      match: jest.fn().mockResolvedValue(undefined),
    },
    clients: { claim: jest.fn() },
    fetch: jest.fn().mockResolvedValue({ ok: true, clone: () => "copy" }),
    location: { origin: "http://localhost" },
    skipWaiting: jest.fn(),
  };
}

function createEvent(request) {
  return {
    request,
    waitUntil: jest.fn(),
    respondWith: jest.fn(),
  };
}

test("installs and activates the cached app shell", async () => {
  const scope = createScope();
  installOfflineShell(scope);
  const installEvent = createEvent();
  scope.listeners.get("install")(installEvent);
  await installEvent.waitUntil.mock.calls[0][0];
  expect(scope.caches.open).toHaveBeenCalledWith("web-template-shell-v1");
  expect(scope.caches.shell.addAll).toHaveBeenCalledWith([
    "/",
    "/client.js",
    "/styles.css",
    "/manifest.webmanifest",
    "/icons/template.svg",
  ]);
  expect(scope.skipWaiting).toHaveBeenCalled();

  const activateEvent = createEvent();
  scope.listeners.get("activate")(activateEvent);
  await activateEvent.waitUntil.mock.calls[0][0];
  expect(scope.caches.delete).toHaveBeenCalledWith("web-template-shell-v0");
  await expect(scope.caches.keys()).resolves.toEqual([
    "web-template-shell-v1",
    "another-app-offline-cache",
  ]);
  expect(scope.clients.claim).toHaveBeenCalled();
});

test("does not activate when app shell caching fails", async () => {
  const scope = createScope();
  const error = new Error("cache failed");
  scope.caches.open.mockResolvedValue({ addAll: jest.fn().mockRejectedValue(error) });
  installOfflineShell(scope);
  const installEvent = createEvent();
  scope.listeners.get("install")(installEvent);

  await expect(installEvent.waitUntil.mock.calls[0][0]).rejects.toBe(error);

  expect(scope.skipWaiting).not.toHaveBeenCalled();
});

test.each([
  ["POST", "http://localhost/page"],
  ["GET", "https://example.com/page"],
  ["GET", "http://localhost/api/example"],
  ["GET", "http://localhost/health"],
  ["GET", "http://localhost/ready"],
])("does not intercept %s %s", (method, url) => {
  const scope = createScope();
  installOfflineShell(scope);
  const event = createEvent({ method, url });
  scope.listeners.get("fetch")(event);
  expect(event.respondWith).not.toHaveBeenCalled();
});

test("serves a cached app asset", async () => {
  const scope = createScope();
  scope.caches.match.mockResolvedValue("cached page");
  installOfflineShell(scope);
  const event = createEvent({ method: "GET", url: "http://localhost/" });
  scope.listeners.get("fetch")(event);
  await expect(event.respondWith.mock.calls[0][0]).resolves.toBe("cached page");
  expect(scope.fetch).not.toHaveBeenCalled();
});

test("stores an uncached screenshot before returning its response", async () => {
  const scope = createScope();
  let finishCacheWrite;
  const cacheWrite = new Promise((resolve) => {
    finishCacheWrite = resolve;
  });
  let signalCacheWrite;
  const cacheWriteStarted = new Promise((resolve) => {
    signalCacheWrite = resolve;
  });
  const cache = {
    put: jest.fn(() => {
      signalCacheWrite();
      return cacheWrite;
    }),
  };
  const response = { ok: true, clone: () => "copy" };
  scope.caches.open.mockResolvedValue(cache);
  scope.fetch.mockResolvedValue(response);
  installOfflineShell(scope);
  const event = createEvent({ method: "GET", url: "http://localhost/screenshots/preview.png" });
  scope.listeners.get("fetch")(event);
  const result = event.respondWith.mock.calls[0][0];
  let responseReturned = false;
  result.then(() => {
    responseReturned = true;
  });
  await cacheWriteStarted;
  expect(cache.put).toHaveBeenCalledWith(event.request, "copy");
  expect(responseReturned).toBe(false);
  finishCacheWrite();
  await expect(result).resolves.toBe(response);
  expect(scope.fetch).toHaveBeenCalledWith(event.request);
});

test("returns an online screenshot when caching fails", async () => {
  const scope = createScope();
  const response = { ok: true, clone: () => "copy" };
  scope.caches.open.mockResolvedValue({
    put: jest.fn().mockRejectedValue(new Error("cache failed")),
  });
  scope.fetch.mockResolvedValue(response);
  installOfflineShell(scope);
  const event = createEvent({ method: "GET", url: "http://localhost/screenshots/preview.png" });
  scope.listeners.get("fetch")(event);

  await expect(event.respondWith.mock.calls[0][0]).resolves.toBe(response);
});

test("fetches a failed response without caching it", async () => {
  const scope = createScope();
  scope.fetch.mockResolvedValue({ ok: false });
  installOfflineShell(scope);
  const event = createEvent({ method: "GET", url: "http://localhost/styles.css" });
  scope.listeners.get("fetch")(event);
  await expect(event.respondWith.mock.calls[0][0]).resolves.toEqual({ ok: false });
  expect(scope.caches.open).not.toHaveBeenCalled();
});
