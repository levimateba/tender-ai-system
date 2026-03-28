"use client";

import React, { createContext, useContext, useMemo, useState } from "react";

interface SidebarContextValue {
  isExpanded: boolean;
  isHovered: boolean;
  isMobileOpen: boolean;
  toggleExpanded: () => void;
  setHovered: (hovered: boolean) => void;
  toggleMobile: () => void;
  closeMobile: () => void;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const value = useMemo(
    () => ({
      isExpanded,
      isHovered,
      isMobileOpen,
      toggleExpanded: () => setIsExpanded((value) => !value),
      setHovered: setIsHovered,
      toggleMobile: () => setIsMobileOpen((value) => !value),
      closeMobile: () => setIsMobileOpen(false),
    }),
    [isExpanded, isHovered, isMobileOpen]
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider");
  }
  return context;
}
