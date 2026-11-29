import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createElement, type ReactNode } from "react";
import { api } from "../api/client";
import { useRooms } from "./useRooms";

vi.mock("../api/client", () => ({
  api: { get: vi.fn() },
}));

function criarWrapper() {
  const cliente = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: cliente }, children);
}

describe("useRooms", () => {
  beforeEach(() => {
    vi.mocked(api.get).mockReset();
  });

  it("busca os quartos pelo endpoint real do hotel", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: [{ id: 1, type: "Standard" }] });

    const { result } = renderHook(() => useRooms(5), { wrapper: criarWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(api.get).toHaveBeenCalledWith("/rooms/hotel/5");
    expect(result.current.data).toEqual([{ id: 1, type: "Standard" }]);
  });

  it("não chama a API sem hotelId", () => {
    const { result } = renderHook(() => useRooms(undefined), { wrapper: criarWrapper() });

    expect(result.current.fetchStatus).toBe("idle");
    expect(api.get).not.toHaveBeenCalled();
  });
});
