import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import AdminLayout from "./AdminLayout";

// O menu tem testes próprios; aqui basta saber que ele aparece.
vi.mock("../components/Sidebar", () => ({
  default: () => <nav>menu lateral</nav>,
}));

describe("AdminLayout", () => {
  it("mostra o menu lateral e a tela da rota filha", () => {
    render(
      <MemoryRouter initialEntries={["/app"]}>
        <Routes>
          <Route path="/app" element={<AdminLayout />}>
            <Route index element={<p>conteúdo da tela</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("menu lateral")).toBeTruthy();
    expect(screen.getByText("conteúdo da tela")).toBeTruthy();
  });
});
