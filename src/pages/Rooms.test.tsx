import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import Rooms from "./Rooms";
import { useRooms } from "../hooks/useRooms";

vi.mock("../hooks/useRooms", () => ({
  useRooms: vi.fn(),
}));

// O card tem detalhes visuais que não interessam aqui: só mostra o tipo do quarto.
vi.mock("../components/RoomCard", () => ({
  default: ({ room }: { room: { type: string } }) => <div>{room.type}</div>,
}));

function Destino() {
  const local = useLocation();
  return <p>rota:{local.pathname}</p>;
}

function renderizar() {
  return render(
    <MemoryRouter initialEntries={["/app/hotels/1/rooms"]}>
      <Routes>
        <Route path="/app/hotels/:hotelId/rooms" element={<Rooms />} />
        <Route path="/app/hotels/:hotelId/rooms/new" element={<Destino />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Rooms (lista de quartos)", () => {
  beforeEach(() => {
    vi.mocked(useRooms).mockReset();
  });

  it("mostra o carregamento", () => {
    vi.mocked(useRooms).mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    } as unknown as ReturnType<typeof useRooms>);

    renderizar();

    expect(screen.getByText("Carregando...")).toBeTruthy();
  });

  it("mostra a mensagem de erro quando a busca falha", () => {
    vi.mocked(useRooms).mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    } as unknown as ReturnType<typeof useRooms>);

    renderizar();

    expect(screen.getByText("Erro ao carregar os quartos. Tente novamente.")).toBeTruthy();
  });

  it("mostra o estado vazio quando o hotel não tem quartos", () => {
    vi.mocked(useRooms).mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useRooms>);

    renderizar();

    expect(screen.getByText(/Nenhum quarto cadastrado ainda/)).toBeTruthy();
  });

  it("lista um card para cada quarto do hotel", () => {
    vi.mocked(useRooms).mockReturnValue({
      data: [
        { id: 1, type: "Standard" },
        { id: 2, type: "Suíte" },
      ],
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useRooms>);

    renderizar();

    expect(screen.getByText("Standard")).toBeTruthy();
    expect(screen.getByText("Suíte")).toBeTruthy();
  });

  it("o botão de novo quarto leva ao formulário do hotel atual", () => {
    vi.mocked(useRooms).mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useRooms>);

    renderizar();
    fireEvent.click(screen.getAllByText("+ Novo Quarto")[0]);

    expect(screen.getByText("rota:/app/hotels/1/rooms/new")).toBeTruthy();
  });
});
