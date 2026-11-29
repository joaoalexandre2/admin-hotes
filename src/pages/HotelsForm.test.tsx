import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import HotelForm from "./HotelsForm";
import { api } from "../api/client";

vi.mock("../api/client", () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
}));

function renderizar(caminho: string) {
  return render(
    <MemoryRouter initialEntries={[caminho]}>
      <Routes>
        <Route path="/hotels/new" element={<HotelForm />} />
        <Route path="/hotels/:id" element={<HotelForm />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("HotelForm", () => {
  let alerta: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.mocked(api.get).mockReset();
    vi.mocked(api.post).mockReset();
    vi.mocked(api.put).mockReset();
    alerta = vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  afterEach(() => {
    alerta.mockRestore();
  });

  it("não envia o formulário sem os campos obrigatórios", () => {
    const { container } = renderizar("/hotels/new");

    const formulario = container.querySelector("form");
    if (!formulario) throw new Error("formulário não encontrado");
    fireEvent.submit(formulario);

    expect(alerta).toHaveBeenCalledWith("Preencha os campos obrigatórios");
    expect(api.post).not.toHaveBeenCalled();
    expect(api.put).not.toHaveBeenCalled();
  });

  it("na edição, busca o hotel pelo id da URL", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { name: "Hotel Sol", city: "Curitiba", pricePerNight: 250, address: "Rua A" },
    });

    renderizar("/hotels/5");

    await waitFor(() => expect(api.get).toHaveBeenCalledWith("/hotels/5"));
  });
});
