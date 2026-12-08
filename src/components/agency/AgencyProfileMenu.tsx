"use client";

import Link from "next/link";
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react";
import { useLogout } from "@/src/hooks/useAuth";
import { useAppSelector } from "@/src/lib/redux/hooks";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

/** Signed-in user's avatar + dropdown for the agency header. */
export default function AgencyProfileMenu({ isAdmin }: { isAdmin: boolean }) {
  const { firstName, lastName, email } = useAppSelector(
    (state) => state.auth.userInformation
  );
  // Public site: stay on the page after signing out.
  const { mutate: logout, isPending } = useLogout(null);

  const name = [firstName, lastName].filter(Boolean).join(" ");
  const initials =
    `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase() ||
    email?.[0]?.toUpperCase() ||
    "?";

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="inline-flex h-10 items-center gap-2 rounded-xl pr-2 pl-1 text-sm font-medium text-neutral-200 transition outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#8F87FF]/60"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-[#8F87FF] text-xs font-semibold text-white">
          {initials}
        </span>
        <span className="hidden max-w-[8rem] truncate md:inline">
          {firstName || "Account"}
        </span>
        <ChevronDown className="size-4 text-neutral-400" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="z-[60] w-60 border-white/10 bg-neutral-900 text-neutral-200"
      >
        <DropdownMenuLabel className="font-normal">
          <p className="truncate font-medium text-white">
            {name || "Signed in"}
          </p>
          {email && (
            <p className="truncate text-xs text-neutral-400">{email}</p>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-white/10" />
        {isAdmin && (
          <DropdownMenuItem
            asChild
            className="focus:bg-white/10 focus:text-white"
          >
            <Link href="/admin">
              <LayoutDashboard className="size-4" />
              Admin Dashboard
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          disabled={isPending}
          onSelect={() => logout()}
          className="text-rose-400 focus:bg-rose-500/10 focus:text-rose-400"
        >
          <LogOut className="size-4 text-rose-400" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
