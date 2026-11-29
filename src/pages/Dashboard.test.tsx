import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Dashboard from "./Dashboard";

describe("Dashboard", () => {
  it("apresenta o painel e os dois atalhos de hotéis e quartos", () => {
    render(<Dashboard />);

    expect(screen.getByText("Painel Administrativo")).toBeTruthy();
    expect(screen.getByText("Gerencie todos os hotéis cadastrados")).toBeTruthy();
    expect(screen.getByText("Controle disponibilidade e preços")).toBeTruthy();
  });
});
