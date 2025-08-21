"use client";

import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import Image from "next/image";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
           <Image src="https://storage.googleapis.com/project-os-prod/images/c5c0b1f1-331b-4f9e-9b93-455b1f8d2b27.jpeg" alt="Skills Seekho Logo" width={24} height={24} className="rounded-sm" />
          <span className="font-bold text-lg">Skills Seekho</span>
        </Link>
        <MobileMenu />
      </div>
    </header>
  );
}
