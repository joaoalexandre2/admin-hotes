import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import RoomsForm from "./RoomsForm";
import { api } from "../api/client";

vi.mock("../api/client", () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
}));

function renderizar(caminho: string) {
  return render(
    <MemoryRouter initialEntries={[caminho]}>
      <Routes>
        <Route path="/app/hotels/:hotelId/rooms/new" element={<RoomsForm />} />
        <Route path="/app/hotels/:hotelId/rooms/:id" element={<RoomsForm />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("RoomsForm", () => {
  beforeEach(() => {
    vi.mocked(api.get).mockReset();
    vi.mocked(api.post).mockReset();
    vi.mocked(api.put).mockReset();
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  it("na edição, carrega o quarto e envia a atualização com o hotelId da URL", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: {
        roomNumber: 101,
        type: "Standard",
        beds: 2,
        capacity: 2,
        price: 300,
        availability: true,
      },
    });
    vi.mocked(api.put).mockResolvedValue({ data: {} });

    const { container } = renderizar("/app/hotels/3/rooms/7");

    await waitFor(() => expect(api.get).toHaveBeenCalledWith("/rooms/7"));

    const formulario = container.querySelector("form");
    if (!formulario) throw new Error("formulário não encontrado");
    fireEvent.submit(formulario);

    await waitFor(() => expect(api.put).toHaveBeenCalledTimes(1));
    expect(api.put).toHaveBeenCalledWith(
      "/rooms/7",
      expect.objectContaining({
        roomNumber: 101,
        beds: 2,
        capacity: 2,
        price: 300,
        hotelId: 3,
      })
    );
    expect(api.post).not.toHaveBeenCalled();
  });

  it("na criação, não envia o formulário com campos vazios", () => {
    const alerta = vi.spyOn(window, "alert").mockImplementation(() => {});
    const { container } = renderizar("/app/hotels/3/rooms/new");

    const formulario = container.querySelector("form");
    if (!formulario) throw new Error("formulário não encontrado");
    fireEvent.submit(formulario);

    expect(alerta).toHaveBeenCalledWith("Preencha os campos obrigatórios com valores válidos");
    expect(api.post).not.toHaveBeenCalled();
  });
});
