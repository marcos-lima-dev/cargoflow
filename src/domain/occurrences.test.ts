import { describe, expect, it } from "vitest";
import {
  hasPendingOccurrences,
  isOccurrenceType,
  isValidOccurrenceDescription,
  normalizeOccurrenceDescription,
  occurrenceTypes,
} from "./occurrences";

describe("Tipos de ocorrência", () => {
  it("reconhece os seis tipos permitidos", () => {
    for (const type of occurrenceTypes) {
      expect(isOccurrenceType(type)).toBe(true);
    }

    expect(occurrenceTypes).toHaveLength(6);
  });

  it("rejeita tipos não permitidos", () => {
    expect(isOccurrenceType("unknown")).toBe(false);
    expect(isOccurrenceType("")).toBe(false);
  });
});

describe("Descrição da ocorrência", () => {
  it("remove espaços no início e no fim", () => {
    expect(normalizeOccurrenceDescription("  Atraso na entrega  "))
      .toBe("Atraso na entrega");
  });

  it("converte valores ausentes em texto vazio", () => {
    expect(normalizeOccurrenceDescription(undefined)).toBe("");
    expect(normalizeOccurrenceDescription(null)).toBe("");
  });

  it("rejeita descrição vazia ou formada apenas por espaços", () => {
    expect(isValidOccurrenceDescription("")).toBe(false);
    expect(
      isValidOccurrenceDescription(
        normalizeOccurrenceDescription("   "),
      ),
    ).toBe(false);
  });

  it("aceita descrição com até 1.000 caracteres", () => {
    expect(isValidOccurrenceDescription("A".repeat(1000))).toBe(true);
  });

  it("rejeita descrição com mais de 1.000 caracteres", () => {
    expect(isValidOccurrenceDescription("A".repeat(1001))).toBe(false);
  });
});

describe("Necessidade de atenção do serviço", () => {
  it("não sinaliza atenção quando não existem ocorrências", () => {
    expect(hasPendingOccurrences([])).toBe(false);
  });

  it("sinaliza atenção quando existe uma ocorrência pendente", () => {
    expect(hasPendingOccurrences([{ status: "pending" }])).toBe(true);
  });

  it("mantém a atenção quando existem várias ocorrências pendentes", () => {
    expect(
      hasPendingOccurrences([
        { status: "pending" },
        { status: "pending" },
      ]),
    ).toBe(true);
  });

  it("mantém a atenção quando uma foi resolvida e outra continua pendente", () => {
    expect(
      hasPendingOccurrences([
        { status: "resolved" },
        { status: "pending" },
      ]),
    ).toBe(true);
  });

  it("remove a necessidade de atenção quando todas foram resolvidas", () => {
    expect(
      hasPendingOccurrences([
        { status: "resolved" },
        { status: "resolved" },
      ]),
    ).toBe(false);
  });
});
