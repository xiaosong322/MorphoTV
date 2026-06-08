export interface AIModel {
  id: string;
  name: string;
}

export interface PlayHistoryItem {
  vodId: string;
  title: string;
  pic: string;
  episode: string;
  timestamp: number;
  source: string;
  sortOrder: "asc" | "desc";
  skipStart: number;
  skipEnd: number;
}

export interface DetailApiResponse {
  code: number;
  msg: string;
  list: import("../types").Movie[];
}

export interface SearchSite {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
  extractionType: string;
}
