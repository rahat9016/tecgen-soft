"use client";

import { Skeleton } from "@/src/components/ui/skeleton";
import { useAccess } from "@/src/hooks/usePermissions";
import { useAppSelector } from "@/src/lib/redux/hooks";
import { humanizeCode } from "@/src/utils/permissions";
import StatCard from "./StatCard";

export default function AdminDashboard() {
  const { firstName } = useAppSelector((state) => state.auth.userInformation);
  const { access, isPending, isError, error } = useAccess();

  if (isPending) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40 rounded-xl" />
        ))}
      </div>
    );
  }

  if (isError || !access) {
    return (
      <div className="bg-white rounded-xl p-8 text-rose-600">
        {error?.message ?? "Could not load your permissions."}
      </div>
    );
  }

  const permissionCount = access.groups.reduce(
    (sum, g) => sum + g.permissions.length,
    0
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 sm:p-8">
        <h1 className="text-2xl text-secondary-dark font-semibold">
          Welcome back{firstName ? `, ${firstName}` : ""}
        </h1>
        <p className="mt-1 text-secondary-foreground">
          {access.scope === "PLATFORM"
            ? "Platform admin · TecGen"
            : access.organization
              ? `${access.organization.name} · ${access.organization.code}`
              : "Organization"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Roles" value={access.roles.length} />
        <StatCard title="Permissions" value={permissionCount} />
        <StatCard title="Modules" value={access.groups.length} />
      </div>

      <div className="bg-white rounded-xl p-6 sm:p-8">
        <h2 className="text-lg text-secondary-dark font-semibold mb-4">
          Your permissions
        </h2>
        {access.roles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {access.roles.map((role) => (
              <span
                key={role}
                className="px-3 py-1 rounded-full bg-light text-secondary-dark text-sm font-medium"
              >
                {humanizeCode(role)}
              </span>
            ))}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {access.groups.map((group) => (
            <div
              key={group.module}
              className="border border-light-dark rounded-lg p-4"
            >
              <h3 className="font-semibold text-secondary-dark mb-2">
                {humanizeCode(group.module)}
              </h3>
              <ul className="space-y-1">
                {group.permissions.map((p) => (
                  <li
                    key={p.id}
                    className="text-sm text-secondary-gary"
                    title={p.name}
                  >
                    {p.description || p.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
