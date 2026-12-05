import path from 'node:path';

/**
 * Validates that `targetPath` resolves strictly inside `cwd` without path traversal,
 * null bytes, control characters, or Windows/POSIX root escapes.
 */
export function isSafeTarget(targetPath: string, cwd: string): boolean {
  if (!targetPath || targetPath.includes('\0')) {
    return false;
  }

  // Reject control characters.
  if (/[\x01-\x1f]/.test(targetPath)) {
    return false;
  }

  // Decode URL-encoded sequences iteratively to catch double-encoded traversal.
  let decodedPath = targetPath;
  try {
    let prevPath = '';
    while (decodedPath !== prevPath && decodedPath.includes('%')) {
      prevPath = decodedPath;
      decodedPath = decodeURIComponent(decodedPath);
    }
  } catch {
    return false;
  }

  if (decodedPath.includes('\0') || /[\x01-\x1f]/.test(decodedPath)) {
    return false;
  }

  const hasTraversal = (value: string): boolean => {
    const withoutRouteSpread = value.replace(/\[\.\.\..*?\]/g, '');
    return withoutRouteSpread.includes('..');
  };

  if (hasTraversal(targetPath) || hasTraversal(decodedPath)) {
    return false;
  }

  // Reject absolute paths (POSIX `/...`, Windows `C:\...`, UNC `\\...`).
  if (path.isAbsolute(decodedPath) || /^[a-zA-Z]:/.test(decodedPath) || decodedPath.startsWith('\\\\')) {
    return false;
  }

  const normalizedRoot = path.resolve(cwd);
  const resolvedTarget = path.resolve(normalizedRoot, decodedPath);
  const relative = path.relative(normalizedRoot, resolvedTarget);

  if (relative === '' || relative.startsWith('..') || path.isAbsolute(relative)) {
    return false;
  }

  return true;
}
