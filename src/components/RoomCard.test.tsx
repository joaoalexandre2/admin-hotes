import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import RoomCard from "./RoomCard";

function Destino() {
  const local = useLocation();
  return <p>rota:{local.pathname}</p>;
}

const quarto = {
  id: 7,
  type: "Suíte",
  beds: 2,
  capacity: 3,
  price: 450,
  availability: true,
};

function renderizar(room = quarto) {
  return render(
    <MemoryRouter initialEntries={["/lista"]}>
      <Routes>
        <Route path="/lista" element={<RoomCard room={room} />} />
        <Route path="/app/rooms/edit/:id" element={<Destino />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("RoomCard", () => {
  it("mostra tipo, camas, capacidade e preço", () => {
    renderizar();

    expect(screen.getByText("Suíte")).toBeTruthy();
    expect(screen.getByText("🛏 2 camas")).toBeTruthy();
    expect(screen.getByText("👤 3 pessoas")).toBeTruthy();
    expect(screen.getByText("R$ 450")).toBeTruthy();
  });

  it("indica quando o quarto está disponível ou não", () => {
    const { unmount } = renderizar();
    expect(screen.getByText("Disponível")).toBeTruthy();
    unmount();

    renderizar({ ...quarto, availability: false });
    expect(screen.getByText("Indisponível")).toBeTruthy();
  });

  it("o botão Editar leva à edição do quarto", () => {
    renderizar();

    fireEvent.click(screen.getByText("Editar"));

    expect(screen.getByText("rota:/app/rooms/edit/7")).toBeTruthy();
  });
});
