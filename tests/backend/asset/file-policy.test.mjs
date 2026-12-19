import { expect, jest, test } from "@jest/globals";
import verifyAssetFile from "../../../src/backend/asset/file-policy.mjs";

test("accepts a matching file inside the root", async () => {
  const identity = { dev: 1n, ino: 2n };
  await expect(
    verifyAssetFile(
      "C:/assets/file",
      "C:/assets",
      identity,
      async (path) => path,
      jest.fn().mockResolvedValue(identity),
    ),
  ).resolves.toBeUndefined();
});
