"use client";

import { AppProvider } from "@/context/AppContext";
import type { FC, ReactNode } from "react";

interface ProvidersProps {
  children: ReactNode;
}

export const Providers: FC<ProvidersProps> = ({ children }) => {
  return <AppProvider>{children}</AppProvider>;
};
