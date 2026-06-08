import { API_SITES } from "@/config/apiSites";
import type { ApiSite } from "@/types/index";

/**
 * Get all available API sites (default + custom from localStorage).
 */
export function getAllApiSites(): ApiSite[] {
  const defaultSites = API_SITES;
  const customSites: ApiSite[] = JSON.parse(localStorage.getItem("customApiSites") || "[]");
  return [...defaultSites, ...customSites];
}

/**
 * Find a specific site by its key.
 */
export function findSiteByKey(key: string): ApiSite | undefined {
  return getAllApiSites().find((site) => site.key === key);
}

/**
 * Get the display name for a site by its key.
 */
export function getSiteNameByKey(sourceKey: string): string {
  const site = findSiteByKey(sourceKey);
  return site?.name || "未知站点";
}
