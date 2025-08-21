
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function Splash() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!showSplash) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-background">
      <div className="animate-pulse">
        <Image src="https://storage.googleapis.com/project-os-prod/images/c5c0b1f1-331b-4f9e-9b93-455b1f8d2b27.jpeg" alt="Skills Seekho Logo" width={150} height={150} />
      </div>
    </div>
  );
}
