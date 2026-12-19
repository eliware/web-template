import { open as openFile, realpath, stat } from "node:fs/promises";
import verifyAssetFile from "./file-policy.mjs";

function isMissingAsset(error) {
  return error?.code === "ENOENT" || error?.code === "ENOTDIR";
}

export default async function readAsset(
  file,
  {
    root,
    openFile: open = openFile,
    realpath: resolveRealPath = realpath,
    stat: getStatus = stat,
  } = {},
) {
  let handle;
  try {
    handle = await open(file, "r");
    const openedFile = await handle.stat({ bigint: true });
    await verifyAssetFile(file, root, openedFile, resolveRealPath, getStatus);
    const content = await handle.readFile();
    await verifyAssetFile(file, root, openedFile, resolveRealPath, getStatus);
    return content;
  } catch (error) {
    if (isMissingAsset(error)) return null;
    throw error;
  } finally {
    if (handle) await handle.close();
  }
}
