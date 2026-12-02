import { expect, test } from "@jest/globals";
import resolveRoute from "../../src/backend/route-resolver.mjs";

test("resolves a path from the route table", () => {
  expect(resolveRoute("/client.js")).toEqual({
    root: "build",
    file: "client.js",
    contentType: "text/javascript",
  });
});

test("returns no route for an unknown path", () => {
  expect(resolveRoute("/private")).toBeNull();
});
