"use client";

import { useSyncExternalStore } from "react";

export type DemoRole = "GESTOR" | "ASESOR";

export type DemoUser = {
  email: string;
  role: DemoRole;
  name: string;
  position: string;
  initials: string;
  home: string;
};

const USERS: DemoUser[] = [
  {
    email: "gestor@kivo.bo",
    role: "GESTOR",
    name: "Gestor de Clientes Prueba 1",
    position: "Gestor de clientes",
    initials: "GD",
    home: "/nuevas-solicitudes",
  },
  {
    email: "asesor@kivo.bo",
    role: "ASESOR",
    name: "Asesor 1",
    position: "Asesor de Préstamos",
    initials: "A1",
    home: "/asesor",
  },
];

const KEY = "kivo.demo.session.v1";
const EVENT = "kivo:session-changed";

// Exclusivamente para demostración.
// No constituye autenticación ni autorización real.

export function findDemoUser(email: string) {
  return USERS.find(
    user => user.email === email.trim().toLowerCase()
  ) ?? null;
}

export function validateDemoLogin(
  email: string,
  password: string,
) {
  return password === "kivo2026"
    ? findDemoUser(email)
    : null;
}

export function saveDemoSession(
  user: DemoUser,
  remember = false,
) {
  window.sessionStorage.removeItem(KEY);
  window.localStorage.removeItem(KEY);

  const storage = remember
    ? window.localStorage
    : window.sessionStorage;

  storage.setItem(KEY, user.email);

  window.dispatchEvent(new Event(EVENT));
}

export function clearDemoSession() {
  window.sessionStorage.removeItem(KEY);
  window.localStorage.removeItem(KEY);

  window.dispatchEvent(new Event(EVENT));
}

function getSnapshot(): string | null {
  return (
    window.sessionStorage.getItem(KEY) ??
    window.localStorage.getItem(KEY)
  );
}

function getServerSnapshot() {
  return undefined;
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useDemoSession() {
  const email = useSyncExternalStore<
    string | null | undefined
  >(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return {
    ready: email !== undefined,
    user: email ? findDemoUser(email) : null,
  };
}

export function canAccessDemoRoute(
  role: DemoRole,
  pathname: string,
) {
  const belongsTo = (prefix: string) =>
    pathname === prefix ||
    pathname.startsWith(prefix + "/");

  if (belongsTo("/calculadora-prestamos")) {
    return true;
  }

  if (role === "ASESOR") {
    return belongsTo("/asesor");
  }

  return [
    "/nuevas-solicitudes",
    "/onboarding",
    "/seguimiento",
    "/cobros-reportes",
  ].some(belongsTo);
}
