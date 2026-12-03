import capturePageScreenshot from "./browser-capture.mjs";
import resolveScreenshotOptions from "./screenshot/options.mjs";
import prepareScreenshotOutput from "./screenshot/output.mjs";

export default async function captureScreenshot({ url, output, makeDirectory }) {
  const options = resolveScreenshotOptions({ url, output });
  return capturePageScreenshot({
    url: options.url,
    prepareTarget: () => prepareScreenshotOutput(options.output, makeDirectory),
  });
}
