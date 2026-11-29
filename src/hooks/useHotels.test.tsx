import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createElement, type ReactNode } from "react";
import { api } from "../api/client";
import { useHotels } from "./useHotels";

vi.mock("../api/client", () => ({
  api: { get: vi.fn() },
}));

function criarWrapper() {
  const cliente = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: cliente }, children);
}

describe("useHotels", () => {
  beforeEach(() => {
    vi.mocked(api.get).mockReset();
  });

  it("lê a lista paginada do Spring Page pelo campo content", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: {
        content: [{ id: 1, name: "Hotel Sol", city: "Curitiba", pricePerNight: 250 }],
        totalElements: 1,
      },
    });

    const { result } = renderHook(() => useHotels(), { wrapper: criarWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(api.get).toHaveBeenCalledWith("/hotels");
    expect(result.current.data).toEqual([
      { id: 1, name: "Hotel Sol", city: "Curitiba", pricePerNight: 250 },
    ]);
  });
});
