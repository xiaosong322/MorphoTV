import { API_SITES } from '@/config/apiSites';

export function getSelectedApiSites(): string[] {
  const saved = localStorage.getItem('selectedApiSites');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      console.warn('Failed to parse selectedApiSites from localStorage');
    }
  }
  return [API_SITES[0].key];
}

export function setSelectedApiSites(keys: string[]) {
  localStorage.setItem('selectedApiSites', JSON.stringify(keys));
} 