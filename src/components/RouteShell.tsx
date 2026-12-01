"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import AppShell from "./AppShell";
import {
  useDemoSession,
  canAccessDemoRoute,
} from "@/lib/demo-session";

export default function RouteShell({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready, user } = useDemoSession();

  const isAuthRoute =
    pathname === "/" ||
    pathname === "/login" ||
    pathname?.startsWith("/login/");

  const allowed =
    !!user &&
    !!pathname &&
    canAccessDemoRoute(user.role, pathname);

  useEffect(() => {
    if (!ready || isAuthRoute || !pathname) {
      return;
    }

    if (!user) {
      router.replace("/login");
      return;
    }

    if (!allowed) {
      router.replace(user.home);
    }
  }, [
    ready,
    isAuthRoute,
    pathname,
    user,
    allowed,
    router,
  ]);

  if (isAuthRoute) {
    return <>{children}</>;
  }

  if (!ready || !allowed) {
    return null;
  }

  return <AppShell>{children}</AppShell>;
}
