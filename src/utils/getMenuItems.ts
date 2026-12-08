import Blogs from "@/public/icons/Blogs.svg";
import dashboard from "@/public/icons/dashboard.svg";

import { StaticImageData } from "next/image";
export interface MenuItem {
  label: string;
  icon: StaticImageData;
  href?: string;
  children?: { label: string; href: string }[];
}
export function getMenuItems(): MenuItem[] {
  return [
    { label: "Dashboard", icon: dashboard, href: "/admin" },
    { label: "Blogs", icon: Blogs, href: "/admin/blogs" },
  ];
}
