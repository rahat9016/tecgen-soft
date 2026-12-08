"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

import { gatewayURL } from "@/src/config/envConfig";
import { authKey } from "@/src/constants/auth/storageKey";

/** Asks the gateway whether the access-token cookie belongs to someone with an admin scope. */
async function hasAdminScope(token?: string) {
  if (!token) return false;
  try {
    const res = await fetch(`${gatewayURL}/permissions/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const body = (await res.json()) as { data?: { scope?: string } };
    return !!body.data?.scope;
  } catch {
    return false;
  }
}

/**
 * Drops the cached public blog pages after an admin creates or edits a post, so the change shows
 * up right away instead of after the 5-minute revalidation. Only for signed-in users whose
 * `/permissions/me` has a scope (platform or organization admin).
 */
export async function revalidateBlog(id?: string) {
  const token = (await cookies()).get(authKey)?.value;
  if (!(await hasAdminScope(token))) return;

  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  if (id) revalidatePath(`/blog/${id}`);
}
