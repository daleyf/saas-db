"use client";

import type { SavedProduct, ViewedProduct } from "@/lib/types";

const SAVED_KEY = "saas-db:saved-products";
const VIEWED_KEY = "saas-db:viewed-products";

export function getSavedProducts(): SavedProduct[] {
  return readList<SavedProduct>(SAVED_KEY);
}

export function saveProduct(slug: string) {
  const saved = getSavedProducts();
  if (saved.some((item) => item.slug === slug)) return;
  writeList(SAVED_KEY, [{ slug, notes: "", savedAt: new Date().toISOString() }, ...saved]);
}

export function removeSavedProduct(slug: string) {
  writeList(
    SAVED_KEY,
    getSavedProducts().filter((item) => item.slug !== slug)
  );
}

export function updateSavedNotes(slug: string, notes: string) {
  writeList(
    SAVED_KEY,
    getSavedProducts().map((item) => (item.slug === slug ? { ...item, notes } : item))
  );
}

export function getViewedProducts(): ViewedProduct[] {
  return readList<ViewedProduct>(VIEWED_KEY);
}

export function trackViewedProduct(slug: string) {
  const existing = getViewedProducts().filter((item) => item.slug !== slug);
  writeList(VIEWED_KEY, [{ slug, viewedAt: new Date().toISOString() }, ...existing].slice(0, 25));
}

function readList<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, value: T[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(`${key}:changed`));
}
