import { isAbsolute, relative, resolve, sep } from "node:path";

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

export default async function verifyAssetFile(file, root, openedFile, resolveRealPath, getStatus) {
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
