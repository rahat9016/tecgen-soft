/** Only same-site paths are followed after login, so `?redirect=` can't send people elsewhere. */
export function safeRedirect(path: string | null | undefined): string | null {
  if (!path || !path.startsWith("/") || path.startsWith("//")) return null;
  if (path.includes("\\")) return null;
  return path;
}
