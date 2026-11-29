import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { useSession } from "../hooks/useAuth";

vi.mock("../hooks/useAuth", () => ({
  useSession: vi.fn(),
}));

function renderizar() {
  return render(
    <MemoryRouter initialEntries={["/app"]}>
      <Routes>
        <Route path="/login" element={<p>tela de login</p>} />
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <p>painel</p>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  );
}

describe("ProtectedRoute", () => {
  it("mostra o carregamento enquanto a sessão é verificada", () => {
    vi.mocked(useSession).mockReturnValue({ data: undefined, isLoading: true } as unknown as ReturnType<typeof useSession>);

    renderizar();

    expect(screen.getByText("Carregando...")).toBeTruthy();
  });

  it("manda para o login quando não há sessão", () => {
    vi.mocked(useSession).mockReturnValue({ data: null, isLoading: false } as unknown as ReturnType<typeof useSession>);

    renderizar();

    expect(screen.getByText("tela de login")).toBeTruthy();
    expect(screen.queryByText("painel")).toBeNull();
  });

  it("mostra o conteúdo quando a sessão existe", () => {
    vi.mocked(useSession).mockReturnValue({
      data: { username: "admin" },
      isLoading: false,
    } as unknown as ReturnType<typeof useSession>);

    renderizar();

    expect(screen.getByText("painel")).toBeTruthy();
  });
});
