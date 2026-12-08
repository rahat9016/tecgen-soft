"use client";

import { Button } from "@/src/components/ui/button";
import { useLogout } from "@/src/hooks/useAuth";
import { useAppSelector } from "@/src/lib/redux/hooks";
import { ShieldX } from "lucide-react";
import Link from "next/link";
import AdminStatusScreen from "./AdminStatusScreen";

/** `/permissions/me` came back without a scope: new signup, or the organization was deactivated. */
export default function NoAccess() {
  const email = useAppSelector((state) => state.auth.userInformation.email);
  const { mutate: logout, isPending } = useLogout();

  return (
    <AdminStatusScreen
      icon={<ShieldX className="size-7" />}
      title="No access"
      actions={
        <>
          <Button
            disabled={isPending}
            onClick={() => logout()}
            className="bg-primary hover:bg-primary/90 text-white h-11 px-6"
          >
            {isPending ? "Logging out..." : "Log out"}
          </Button>
          <Button asChild variant="outline" className="h-11 px-6">
            <Link href="/">Back to website</Link>
          </Button>
        </>
      }
    >
      {email ? (
        <>
          <span className="font-medium text-secondary-dark">{email}</span> has
          no role yet.
        </>
      ) : (
        "Your account has no role yet."
      )}{" "}
      Ask an admin to give you access, then log in again.
    </AdminStatusScreen>
  );
}
