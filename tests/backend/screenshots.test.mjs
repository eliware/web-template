import { beforeEach, expect, jest, test } from "@jest/globals";
import { resolve } from "node:path";

const prepareScreenshotOutput = jest.fn();
const capturePageScreenshot = jest.fn();
const resolveScreenshotUrl = jest.fn();
const resolveScreenshotPath = jest.fn();
jest.unstable_mockModule("../../src/backend/screenshot/output.mjs", () => ({
  default: prepareScreenshotOutput,
}));
jest.unstable_mockModule("../../src/backend/browser-capture.mjs", () => ({
  default: capturePageScreenshot,
}));
jest.unstable_mockModule("../../src/backend/screenshot/url.mjs", () => ({
  default: resolveScreenshotUrl,
}));
jest.unstable_mockModule("../../src/backend/screenshot/path.mjs", () => ({
  default: resolveScreenshotPath,
}));
const captureScreenshot = (await import("../../src/backend/screenshots.mjs")).default;

beforeEach(() => {
  prepareScreenshotOutput.mockReset();
  resolveScreenshotUrl.mockReset();
  resolveScreenshotPath.mockReset();
  capturePageScreenshot
    .mockReset()
    .mockImplementation(async ({ prepareTarget }) => prepareTarget());
});

test.each([
  [
    "explicit options",
    {
      url: "http://localhost:1020/",
      output: "artifacts/home.png",
      makeDirectory: jest.fn(),
    },
    { url: "http://localhost:1020/", output: "artifacts/home.png" },
  ],
  ["default options", {}, { url: "http://127.0.0.1:1020/", output: "artifacts/home.png" }],
])("coordinates capture with %s", async (_name, input, options) => {
  resolveScreenshotUrl.mockReturnValue(options.url);
  resolveScreenshotPath.mockReturnValue(options.output);
  prepareScreenshotOutput.mockResolvedValue(resolve(options.output));

  await expect(captureScreenshot(input)).resolves.toBe(resolve(options.output));

  expect(resolveScreenshotUrl).toHaveBeenCalledWith(input.url);
  expect(resolveScreenshotPath).toHaveBeenCalledWith(input.output);
  expect(capturePageScreenshot).toHaveBeenCalledWith({
    url: options.url,
    prepareTarget: expect.any(Function),
  });
  await expect(capturePageScreenshot.mock.calls[0][0].prepareTarget()).resolves.toBe(
    resolve(options.output),
  );
  expect(prepareScreenshotOutput).toHaveBeenCalledWith(options.output, input.makeDirectory);
});
