
// // src/hooks/useRooms.ts
// import { useQuery } from "@tanstack/react-query";
// import { api } from "../api/client";

// export function useRooms(hotelId?: number) {
//   return useQuery(
//     ["rooms", hotelId],
//     async () => {
//       const res = hotelId
//         ? await api.get(`/hotels/${hotelId}/rooms`)
//         : await api.get("/rooms");
//       return res.data;
//     },
//       enabled: !!hotelId,
//   );
// }

// import { useQuery } from "@tanstack/react-query";
// import { api } from "../api/client";

// export function useRooms(hotelId?: number) {
//   return useQuery({
//     queryKey: ["rooms", hotelId],
//     queryFn: async () => {
//       const res = hotelId
//         ? await api.get(`/hotels/${hotelId}/rooms`)
//         : await api.get("/rooms");
//       return res.data;
//     },
//     enabled: !!hotelId, // só executa se hotelId existir
//   });
// }

import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client";
import type { Room } from "../types/hotel";

export function useRooms(hotelId?: number) {
  return useQuery({
    queryKey: ["rooms", hotelId],
    // Endpoint do RoomController do backend-hotels-api: GET /api/v1/rooms/hotel/{hotelId}.
    // O backend não lista todos os quartos, então a consulta só roda com hotelId.
    queryFn: async (): Promise<Room[]> => {
      const res = await api.get(`/rooms/hotel/${hotelId}`);
      return res.data;
    },
    enabled: !!hotelId,
  });
}