const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix public/ asset paths with the configured Next.js basePath for GitHub Pages. */
export function withBasePath(path: string): string {
  if (!basePath || !path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
