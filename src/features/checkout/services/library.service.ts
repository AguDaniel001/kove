import { apiRequest } from "@/lib/axios";
import type { LibraryItem, LibraryListParams } from "../types";

const BASE = "/library";

export const libraryService = {
  list(params: LibraryListParams = {}): Promise<LibraryItem[]> {
    return apiRequest<LibraryItem[]>({
      url: BASE,
      method: "GET",
      params,
    });
  },

  get(itemId: string): Promise<LibraryItem> {
    return apiRequest<LibraryItem>({
      url: `${BASE}/${encodeURIComponent(itemId)}`,
      method: "GET",
    });
  },
};
