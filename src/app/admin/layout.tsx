"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    // If the user data is loaded and the user is not an admin, redirect them
    if (user && user.role !== "admin") {
      router.replace("/");
    }
    // If there is no user logged in at all, redirect to login
    if (user === null) {
        router.replace("/login");
    }
  }, [user, router]);
  
  // Render nothing or a loading spinner while checking auth
  if (!user || user.role !== 'admin') {
    return (
        <div className="flex items-center justify-center h-screen">
            <p>Loading...</p>
        </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8 bg-muted/40">
        {children}
      </main>
    </div>
  );
}
