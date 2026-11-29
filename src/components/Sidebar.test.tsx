import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Sidebar from "./Sidebar";
import { authApi } from "../api/client";

vi.mock("../api/client", () => ({
  api: { get: vi.fn() },
  authApi: { get: vi.fn(), post: vi.fn() },
}));

function renderizar() {
  const cliente = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={cliente}>
      <MemoryRouter initialEntries={["/app"]}>
        <Routes>
          <Route path="/app" element={<Sidebar />} />
          <Route path="/login" element={<p>tela de login</p>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("Sidebar", () => {
  beforeEach(() => {
    vi.mocked(authApi.post).mockReset();
  });

  it("tem os links do painel e de hotéis", () => {
    renderizar();

    expect(screen.getByText("Dashboard").getAttribute("href")).toBe("/app");
    expect(screen.getByText("Hotéis").getAttribute("href")).toBe("/app/hotels");
  });

  it("Sair encerra a sessão na API e volta para o login", async () => {
    vi.mocked(authApi.post).mockResolvedValue({ data: {} });
    renderizar();

    fireEvent.click(screen.getByText("Sair"));

    await waitFor(() => expect(authApi.post).toHaveBeenCalledWith("/logout"));
    await waitFor(() => expect(screen.getByText("tela de login")).toBeTruthy());
  });
});
