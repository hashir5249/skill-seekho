"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookMarked,
  Image as ImageIcon,
  Users,
  LogOut,
} from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

const adminNavLinks = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/courses", label: "Courses", icon: BookMarked },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
  { href: "/admin/permissions", label: "Permissions", icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAppContext();

  return (
    <aside className="w-64 flex-shrink-0 bg-card border-r flex flex-col">
      <div className="h-16 border-b flex items-center px-6">
        <Link href="/" className="flex items-center gap-2">
            <Image src="https://storage.googleapis.com/project-os-prod/images/c5c0b1f1-331b-4f9e-9b93-455b1f8d2b27.jpeg" alt="Skills Seekho Logo" width={24} height={24} className="rounded-sm" />
            <span className="font-bold text-lg">Skills Seekho</span>
        </Link>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2">
        {adminNavLinks.map((link) => {
          const isActive = pathname.startsWith(link.href);
          return (
            <Link key={link.href} href={link.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className="w-full justify-start"
              >
                <link.icon className={cn("mr-2 h-4 w-4", isActive && "text-primary")} />
                {link.label}
              </Button>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t">
        <Button onClick={logout} variant="outline" className="w-full justify-start">
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
        </Button>
      </div>
    </aside>
  );
}
