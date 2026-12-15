import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { DEFAULT_SITE_DATA } from "@/data/fallbackData";
import { fetchSiteData } from "@/lib/cms";
import type { SiteData } from "@/types/cms";

interface SiteDataContextValue {
  siteData: SiteData;
  isHydrated: boolean;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  siteData: DEFAULT_SITE_DATA,
  isHydrated: false,
});

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return [30, 58, 138];
  return [r, g, b];
}

function mixWithRgb(
  base: [number, number, number],
  target: [number, number, number],
  weight: number,
): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const r = clamp(base[0] * (1 - weight) + target[0] * weight);
  const g = clamp(base[1] * (1 - weight) + target[1] * weight);
  const b = clamp(base[2] * (1 - weight) + target[2] * weight);
  return `rgb(${r}, ${g}, ${b})`;
}

function applyTenantTheme(data: SiteData) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const primary = data.branding.primaryColor || "#1E3A8A";
  const accent = data.branding.secondaryColor || "#EA580C";

  const pRgb = parseHexRgb(primary);
  const aRgb = parseHexRgb(accent);

  root.style.setProperty("--brand-primary", primary);
  root.style.setProperty("--brand-primary-dark", mixWithRgb(pRgb, [0, 0, 0], 0.28));
  root.style.setProperty("--brand-primary-soft", mixWithRgb(pRgb, [255, 255, 255], 0.91));
  root.style.setProperty("--brand-primary-tint", mixWithRgb(pRgb, [255, 255, 255], 0.84));
  root.style.setProperty("--brand-primary-border", mixWithRgb(pRgb, [255, 255, 255], 0.72));

  root.style.setProperty("--brand-accent", accent);
  root.style.setProperty("--brand-accent-dark", mixWithRgb(aRgb, [0, 0, 0], 0.2));
  root.style.setProperty("--brand-accent-soft", mixWithRgb(aRgb, [255, 255, 255], 0.91));
  root.style.setProperty("--brand-accent-tint", mixWithRgb(aRgb, [255, 255, 255], 0.82));
  root.style.setProperty("--brand-accent-border", mixWithRgb(aRgb, [255, 255, 255], 0.68));

  const faviconSrc = data.branding.faviconUrl || data.branding.logoUrl;
  if (faviconSrc) {
    let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = faviconSrc;
  }
}

export function SiteDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [siteData, setSiteData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    fetchSiteData()
      .then((data) => {
        if (active) {
          applyTenantTheme(data);
          setSiteData(data);
          setIsHydrated(true);
        }
      })
      .catch(() => {
        if (active) setIsHydrated(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteDataContext.Provider value={{ siteData, isHydrated }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
