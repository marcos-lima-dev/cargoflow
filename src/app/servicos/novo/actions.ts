"use server";

import { prisma } from "@/lib/prisma";

type CreateServiceInput = {
  client: string;
  notes: string;
  stops: {
    type: "pickup" | "delivery" | "other";
    description: string;
    address: string;
    scheduledAt: string;
  }[];
};

function parseLocalDateTime(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);

  if (!match) return null;

  const [, y, m, d, h, min] = match;
  const year = Number(y);
  const month = Number(m);
  const day = Number(d);
  const hour = Number(h);
  const minute = Number(min);

  if (
    year < 1000 || month < 1 || month > 12 ||
    day < 1 || day > 31 || hour > 23 || minute > 59
  ) return null;

  const date = new Date(Date.UTC(year, month - 1, day, hour, minute));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day ||
    date.getUTCHours() !== hour ||
    date.getUTCMinutes() !== minute
  ) return null;

  return date;
}

export async function createService(input: CreateServiceInput) {
  if (
    !input ||
    typeof input.client !== "string" ||
    typeof input.notes !== "string" ||
    !Array.isArray(input.stops)
  ) {
    return { success: false, message: "Os dados enviados são inválidos." };
  }

  const client = input.client.trim();
  const notes = input.notes.trim();

  if (!client) {
    return { success: false, message: "Informe o cliente do serviço." };
  }

  if (input.stops.length < 2) {
    return { success: false, message: "O serviço precisa ter pelo menos duas paradas." };
  }

  const stops = [];

  for (let index = 0; index < input.stops.length; index++) {
    const stop = input.stops[index];
    const expectedType =
      index === 0 ? "pickup" :
      index === input.stops.length - 1 ? "delivery" : "other";

    if (
      !stop ||
      stop.type !== expectedType ||
      typeof stop.description !== "string" ||
      typeof stop.address !== "string" ||
      typeof stop.scheduledAt !== "string"
    ) {
      return { success: false, message: "Confira as informações das paradas." };
    }

    const description = stop.description.trim();
    const address = stop.address.trim();
    const scheduledAt = parseLocalDateTime(stop.scheduledAt);

    if (!description || !address || !scheduledAt) {
      return {
        success: false,
        message: "Preencha corretamente a atividade, o endereço e o horário de cada parada.",
      };
    }

    stops.push({
      sequence: index + 1,
      type: stop.type,
      description,
      address,
      scheduledAt,
    });
  }

  try {
    await prisma.service.create({
      data: {
        client,
        notes: notes || null,
        stops: { create: stops },
      },
    });

    return { success: true, message: "Serviço cadastrado e salvo com sucesso!" };
  } catch (error) {
    console.error("Erro ao cadastrar serviço:", error);
    return {
      success: false,
      message: "Não foi possível salvar o serviço. Tente novamente.",
    };
  }
}
