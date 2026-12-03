import { expect, test } from "@jest/globals";
import resolveScreenshotOptions from "../../../src/backend/screenshot/options.mjs";

test.each([
  [
    "explicit options",
    { url: "https://example.test/", output: "artifacts/example.png" },
    {
      url: "https://example.test/",
      output: "artifacts/example.png",
    },
  ],
  [
    "default options",
    undefined,
    {
      url: "http://127.0.0.1:1020/",
      output: "artifacts/home.png",
    },
  ],
])("resolves %s", (_name, input, expected) => {
  expect(resolveScreenshotOptions(input)).toEqual(expected);
});
