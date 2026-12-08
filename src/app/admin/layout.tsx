"use client";

import NoAccess from "@/src/components/admin/NoAccess/NoAccess";
import AdminStatusScreen from "@/src/components/admin/NoAccess/AdminStatusScreen";
import DashboardHeader from "@/src/components/layout/dashboardLayout/DashboardHeader";
import Sidebar from "@/src/components/shared/sidebar/Sidebar";
import { Button } from "@/src/components/ui/button";
import { ACTIVE_ORGANIZATION_KEY, useAccess } from "@/src/hooks/usePermissions";
import { setActiveOrganization } from "@/src/lib/redux/features/permission/permissionSlice";
import { useAppDispatch } from "@/src/lib/redux/hooks";
import { CloudOff, Loader2 } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useAppDispatch();
  // `/permissions/me` decides whether the panel opens at all (`scope`) and what it shows.
  const { access, isPending, isError, error, refetch, isFetching } =
    useAccess();

  // TecGen colors for the panel, including menus and dialogs that render outside it (portals).
  useEffect(() => {
    document.body.classList.add("theme-tecgen");
    return () => document.body.classList.remove("theme-tecgen");
  }, []);

  // Members of several organizations: restore the one picked last time.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_ORGANIZATION_KEY);
      if (saved) dispatch(setActiveOrganization(saved));
    } catch {
      // Storage blocked: start with the first organization.
    }
  }, [dispatch]);

  if (isPending) {
    return (
      <div className="theme-tecgen min-h-screen flex items-center justify-center bg-light">
        <Loader2
          className="size-8 animate-spin text-primary"
          aria-label="Loading"
        />
      </div>
    );
  }

  if (isError) {
    return (
      <AdminStatusScreen
        icon={<CloudOff className="size-7" />}
        title="Couldn't open the admin panel"
        actions={
          <Button
            disabled={isFetching}
            onClick={() => refetch()}
            className="bg-primary hover:bg-primary/90 text-white h-11 px-6"
          >
            {isFetching ? "Trying..." : "Try again"}
          </Button>
        }
      >
        {error?.message}
      </AdminStatusScreen>
    );
  }

  if (!access?.scope) return <NoAccess />;

  return (
    <div className="flex w-full h-screen overflow-hidden">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 lg:ml-0 min-w-0 w-full flex flex-col overflow-hidden">
        <div className="w-full sticky top-0 z-30 bg-white">
          <DashboardHeader toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        </div>
        <div className="p-3 sm:p-4 lg:p-6 w-full overflow-y-auto h-[calc(100vh-75px)] scrollbar-hide bg-light">
          <div className="w-full max-w-full ">{children}</div>
        </div>
      </div>
    </div>
  );
}
