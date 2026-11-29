import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client";
import type { Hotel } from "../types/hotel";

export function useHotels() {
  return useQuery({
    queryKey: ["hotels"],
    queryFn: async (): Promise<Hotel[]> => {
      const res = await api.get("/hotels");
      return res.data.content; // importante (Spring Page)
    }
  });
}

