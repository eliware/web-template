import capturePageScreenshot from "./browser-capture.mjs";
import resolveScreenshotUrl from "./screenshot/url.mjs";
import resolveScreenshotPath from "./screenshot/path.mjs";
import prepareScreenshotOutput from "./screenshot/output.mjs";

export default async function captureScreenshot({ url, output, makeDirectory }) {
  const screenshotUrl = resolveScreenshotUrl(url);
  const screenshotPath = resolveScreenshotPath(output);
  return capturePageScreenshot({
    url: screenshotUrl,
    prepareTarget: () => prepareScreenshotOutput(screenshotPath, makeDirectory),
  });
}
