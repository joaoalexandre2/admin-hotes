import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Sem os globals do Vitest, a Testing Library não desmonta a tela sozinha entre os testes.
// Sem isso, o que um teste renderizou continua no DOM do próximo.
afterEach(() => {
  cleanup();
});
