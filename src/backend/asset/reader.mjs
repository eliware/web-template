import { open as openFile, realpath, stat } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";

function isMissingAsset(error) {
  return error?.code === "ENOENT" || error?.code === "ENOTDIR";
}

function isInsideRoot(root, assetPath) {
  const relativePath = relative(root, assetPath);
  return (
    relativePath !== "" &&
    relativePath !== ".." &&
    !relativePath.startsWith(`..${sep}`) &&
    !isAbsolute(relativePath)
  );
}

function isSameFile(first, second) {
  return first.dev === second.dev && first.ino === second.ino;
}

async function verifyFile(file, root, openedFile, resolveRealPath, getStatus) {
  const canonicalRoot = resolve(await resolveRealPath(root));
  const canonicalFile = resolve(await resolveRealPath(file));
  if (!isInsideRoot(canonicalRoot, canonicalFile)) {
    throw new RangeError("asset path must stay within its configured root");
  }
  const currentFile = await getStatus(canonicalFile, { bigint: true });
  if (!isSameFile(openedFile, currentFile)) {
    throw new RangeError("asset changed while it was being opened");
  }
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
    await verifyFile(file, root, openedFile, resolveRealPath, getStatus);
    const content = await handle.readFile();
    await verifyFile(file, root, openedFile, resolveRealPath, getStatus);
    return content;
  } catch (error) {
    if (isMissingAsset(error)) return null;
    throw error;
  } finally {
    if (handle) await handle.close();
  }
}
