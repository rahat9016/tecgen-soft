"use client";

import ChangePasswordModal from "@/src/components/admin/ChangePassword/ChangePasswordModal";
import { useLogout } from "@/src/hooks/useAuth";
import { useAccess } from "@/src/hooks/usePermissions";
import { useAppSelector } from "@/src/lib/redux/hooks";
import { humanizeCode } from "@/src/utils/permissions";
import { ChevronDown, KeyRound, LogOut, Menu } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import UserSkeleton from "./Skeleton/UserSkeleton";

export default function DashboardHeader({
  toggleSidebar,
}: {
  toggleSidebar?: () => void;
}) {
  const {
    userInformation: { firstName, lastName, email },
    loading,
  } = useAppSelector((state) => state.auth);
  const { access } = useAccess();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const [passwordOpen, setPasswordOpen] = useState(false);
  const subtitle =
    access?.organization?.name ??
    access?.roles.map(humanizeCode).join(", ") ??
    "";
  const initials =
    `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase() || "?";
  return (
    <div
      className={`h-18 bg-white  flex items-center px-3 md:px-6 border-b border-skeleton gap-3 md:gap-5 justify-between`}
    >
      <div className="flex items-center gap-4">
        {toggleSidebar && (
          <button
            className="lg:hidden p-1 md:p-2 rounded-md hover:bg-gray-100"
            onClick={toggleSidebar}
          >
            <Menu className="w-5 h-5 md:w-6 md:h-6 text-primary" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 md:gap-4 ml-auto">
        {loading ? (
          <UserSkeleton />
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 md:gap-4 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
              <Avatar className="w-8 h-8 md:w-12 md:h-12">
                <AvatarFallback className="bg-secondary text-white font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="hidden sm:block">
                <h2 className="text-primary font-semibold font-inter text-sm md:text-base truncate">
                  Hello, {firstName}
                </h2>
                <p className="text-[#8C8C8C] text-xs md:text-sm font-inter font-normal truncate">
                  {subtitle}
                </p>
              </div>
              <ChevronDown className="hidden sm:block size-4 text-[#8C8C8C]" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <p className="font-medium text-secondary-dark truncate">
                  {firstName} {lastName}
                </p>
                <p className="text-xs text-[#8C8C8C] truncate">{email}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => setPasswordOpen(true)}>
                <KeyRound className="size-4" />
                Change password
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={isLoggingOut}
                onSelect={() => logout()}
                className="text-rose-600 focus:text-rose-600"
              >
                <LogOut className="size-4 text-rose-600" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <ChangePasswordModal open={passwordOpen} onOpenChange={setPasswordOpen} />
    </div>
  );
}
