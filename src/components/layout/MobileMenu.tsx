"use client";

import { useState } from "react";
import Link from "next/link";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/my-courses", label: "My Courses", auth: true },
  { href: "/account", label: "My Account", auth: true },
  { href: "/help", label: "Help" },
];

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAppContext();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };
  
  const handleLinkClick = (href: string) => {
    router.push(href);
    setIsOpen(false);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px] p-0">
        <SheetHeader className="flex flex-row items-center justify-between p-4 border-b">
           <SheetTitle asChild>
             <Link href="/" className="font-bold flex items-center gap-2" onClick={() => setIsOpen(false)}>
                <Image src="https://storage.googleapis.com/project-os-prod/images/c5c0b1f1-331b-4f9e-9b93-455b1f8d2b27.jpeg" alt="Skills Seekho Logo" width={20} height={20} className="rounded-sm" />
                Skills Seekho
              </Link>
           </SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon">
              <X className="h-6 w-6" />
              <span className="sr-only">Close Menu</span>
            </Button>
          </SheetClose>
        </SheetHeader>
        <div className="flex h-[calc(100%-4.5rem)] flex-col">
          <nav className="flex-1 space-y-2 p-4">
            {navLinks.filter(l => user ? true : !l.auth).map((link) => (
              <Button key={link.href} variant="ghost" className="w-full justify-start text-lg" onClick={() => handleLinkClick(link.href)}>
                {link.label}
              </Button>
            ))}
            {user?.role === 'admin' && (
               <Button variant="ghost" className="w-full justify-start text-lg" onClick={() => handleLinkClick('/admin')}>
                Admin Panel
              </Button>
            )}
          </nav>
          <div className="p-4 border-t">
            {user ? (
              <Button onClick={handleLogout} className="w-full" variant="destructive">
                Sign Out
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button onClick={() => handleLinkClick('/login')} className="w-full bg-primary/20 text-primary hover:bg-primary/30" variant="secondary">
                  Login
                </Button>
                <Button onClick={() => handleLinkClick('/signup')} className="w-full">
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
