import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Login from "./Login";
import { authApi } from "../api/client";

vi.mock("../api/client", () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
  authApi: { get: vi.fn(), post: vi.fn() },
}));

function renderizar() {
  const cliente = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={cliente}>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("Login", () => {
  beforeEach(() => {
    vi.mocked(authApi.post).mockReset();
  });

  it("envia usuário e senha para a API de login", async () => {
    vi.mocked(authApi.post).mockResolvedValue({ data: { user: { username: "admin" } } });
    const { container } = renderizar();

    const [usuario, senha] = Array.from(container.querySelectorAll("input"));
    fireEvent.change(usuario, { target: { value: "admin" } });
    fireEvent.change(senha, { target: { value: "segredo" } });
    const formulario = container.querySelector("form");
    if (!formulario) throw new Error("formulário não encontrado");
    fireEvent.submit(formulario);

    await waitFor(() =>
      expect(authApi.post).toHaveBeenCalledWith("/login", { username: "admin", password: "segredo" })
    );
  });

  it("mostra a mensagem de credenciais inválidas quando a API responde 401", async () => {
    vi.mocked(authApi.post).mockRejectedValue({ response: { status: 401 } });
    const { container, findByRole } = renderizar();

    const formulario = container.querySelector("form");
    if (!formulario) throw new Error("formulário não encontrado");
    fireEvent.submit(formulario);

    const alerta = await findByRole("alert");
    expect(alerta.textContent).toBe("Usuário ou senha inválidos.");
  });

  it("mostra mensagem de conexão quando a API não responde", async () => {
    vi.mocked(authApi.post).mockRejectedValue(new Error("rede"));
    const { container, findByRole } = renderizar();

    const formulario = container.querySelector("form");
    if (!formulario) throw new Error("formulário não encontrado");
    fireEvent.submit(formulario);

    const alerta = await findByRole("alert");
    expect(alerta.textContent).toBe("Não foi possível conectar à API. Tente novamente.");
  });
});
