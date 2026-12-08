"use server";

import { jwtDecode } from "jwt-decode";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

import { authKey } from "@/src/constants/auth/storageKey";
import { isAdminRole } from "@/src/utils/UserRoleEnum";

function roleFromToken(token?: string) {
  if (!token) return undefined;
  try {
    return jwtDecode<{ role?: string }>(token).role;
  } catch {
    return undefined;
  }
}

/**
 * Drops the cached public blog pages after an admin creates or edits a post, so the change shows
 * up right away instead of after the 5-minute revalidation. Gated on the admin role in the
 * access-token cookie, the same check `src/proxy.ts` uses for /admin.
 */
export async function revalidateBlog(id?: string) {
  const token = (await cookies()).get(authKey)?.value;
  if (!isAdminRole(roleFromToken(token))) return;

  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  if (id) revalidatePath(`/blog/${id}`);
}
