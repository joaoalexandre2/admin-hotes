import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Hotels from "./Hotels";
import { useHotels } from "../hooks/useHotels";

vi.mock("../hooks/useHotels", () => ({
  useHotels: vi.fn(),
}));

vi.mock("../hooks/useDeleteHotel", () => ({
  useDeleteHotel: () => ({ mutate: vi.fn() }),
}));

function renderizar() {
  return render(
    <MemoryRouter>
      <Hotels />
    </MemoryRouter>
  );
}

describe("Hotels (lista)", () => {
  beforeEach(() => {
    vi.mocked(useHotels).mockReset();
  });

  it("mostra o carregamento enquanto a lista é buscada", () => {
    vi.mocked(useHotels).mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    } as unknown as ReturnType<typeof useHotels>);

    renderizar();

    expect(screen.getByText("Carregando hotéis...")).toBeTruthy();
  });

  it("mostra a mensagem de erro quando a busca falha", () => {
    vi.mocked(useHotels).mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error("falhou"),
    } as unknown as ReturnType<typeof useHotels>);

    renderizar();

    expect(screen.getByText("Erro ao carregar hotéis")).toBeTruthy();
  });

  it("lista nome e cidade de cada hotel", () => {
    vi.mocked(useHotels).mockReturnValue({
      data: [
        { id: 1, name: "Hotel Sol", city: "Curitiba", pricePerNight: 250 },
        { id: 2, name: "Hotel Lua", city: "Florianópolis", pricePerNight: 310 },
      ],
      isLoading: false,
      error: null,
    } as unknown as ReturnType<typeof useHotels>);

    renderizar();

    expect(screen.getByText("Hotel Sol")).toBeTruthy();
    expect(screen.getByText("Curitiba")).toBeTruthy();
    expect(screen.getByText("Hotel Lua")).toBeTruthy();
    expect(screen.getByText("Florianópolis")).toBeTruthy();
  });
});
