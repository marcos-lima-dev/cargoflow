"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { ServiceStatus } from "@/domain/services";
import { allowedStatusTransitions } from "@/domain/service-status";
import {
  isOccurrenceType,
  isValidOccurrenceDescription,
  normalizeOccurrenceDescription,
} from "@/domain/occurrences";

const validStatuses = new Set<string>([
  "requested",
  "registered",
  "planned",
  "executing",
  "completed",
  "cancelled",
]);

export async function updateServiceStatus(
  serviceId: string,
  nextStatus: string,
  cancellationReason?: string,
): Promise<{ success: boolean; message: string }> {
  if (!serviceId?.trim() || !validStatuses.has(nextStatus)) {
    return {
      success: false,
      message: "Dados inválidos para atualização do serviço.",
    };
  }

  const normalizedReason = cancellationReason?.trim() ?? "";

  if (nextStatus === "cancelled") {
    if (!normalizedReason) {
      return {
        success: false,
        message: "Informe o motivo do cancelamento.",
      };
    }

    if (normalizedReason.length > 500) {
      return {
        success: false,
        message: "O motivo do cancelamento deve ter no máximo 500 caracteres.",
      };
    }
  }

  try {
    const service = await prisma.service.findUnique({
      where: { id: serviceId },
      select: { status: true },
    });

    if (!service) {
      return {
        success: false,
        message: "Serviço não encontrado.",
      };
    }

    const currentStatus = service.status;

    if (!allowedStatusTransitions[currentStatus].includes(nextStatus as ServiceStatus)) {
      return {
        success: false,
        message: "Essa mudança de status não é permitida.",
      };
    }

    const result = await prisma.service.updateMany({
      where: {
        id: serviceId,
        status: currentStatus,
      },
      data: {
        status: nextStatus as ServiceStatus,
        ...(nextStatus === "cancelled"
          ? { cancellationReason: normalizedReason }
          : {}),
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "O status foi alterado por outra operação. Atualize a página e tente novamente.",
      };
    }

    revalidatePath("/");
    revalidatePath("/servicos");
    revalidatePath(`/servicos/${serviceId}`);

    return {
      success: true,
      message: "Status do serviço atualizado com sucesso.",
    };
  } catch (error) {
    console.error("[CargoFlow] Erro ao atualizar status:", error);

    return {
      success: false,
      message: "Não foi possível atualizar o status. Tente novamente.",
    };
  }
}


export async function markServiceStopAsExecuted(
  serviceId: string,
  stopId: string,
): Promise<{ success: boolean; message: string }> {
  if (!serviceId?.trim() || !stopId?.trim()) {
    return {
      success: false,
      message: "Dados inválidos para registrar a realização da parada.",
    };
  }

  try {
    const result = await prisma.serviceStop.updateMany({
      where: {
        id: stopId,
        serviceId,
        executedAt: null,
        service: {
          is: {
            status: {
              notIn: ["completed", "cancelled"],
            },
          },
        },
      },
      data: {
        executedAt: new Date(),
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "Parada não encontrada, já realizada ou serviço em status final.",
      };
    }

    revalidatePath("/");
    revalidatePath("/servicos");
    revalidatePath(`/servicos/${serviceId}`);

    return {
      success: true,
      message: "Realização da parada registrada com sucesso.",
    };
  } catch (error) {
    console.error("[CargoFlow] Erro ao registrar realização da parada:", error);

    return {
      success: false,
      message: "Não foi possível registrar a realização da parada.",
    };
  }
}

export async function createServiceOccurrence(
  serviceId: string,
  type: string,
  description: string,
): Promise<{ success: boolean; message: string }> {
  const normalizedDescription = normalizeOccurrenceDescription(description);

  if (
    !serviceId?.trim() ||
    !isOccurrenceType(type) ||
    !normalizedDescription
  ) {
    return {
      success: false,
      message: "Informe o tipo e a descrição da ocorrência.",
    };
  }

  if (!isValidOccurrenceDescription(normalizedDescription)) {
    return {
      success: false,
      message: "A descrição deve ter no máximo 1.000 caracteres.",
    };
  }

  try {
    const service = await prisma.service.findUnique({
      where: { id: serviceId },
      select: { id: true },
    });

    if (!service) {
      return {
        success: false,
        message: "Serviço não encontrado.",
      };
    }

    await prisma.serviceOccurrence.create({
      data: {
        serviceId,
        type,
        description: normalizedDescription,
      },
    });

    revalidatePath("/");
    revalidatePath("/servicos");
    revalidatePath(`/servicos/${serviceId}`);

    return {
      success: true,
      message: "Ocorrência registrada com sucesso.",
    };
  } catch (error) {
    console.error("[CargoFlow] Erro ao registrar ocorrência:", error);

    return {
      success: false,
      message: "Não foi possível registrar a ocorrência.",
    };
  }
}

export async function resolveServiceOccurrence(
  serviceId: string,
  occurrenceId: string,
): Promise<{ success: boolean; message: string }> {
  if (!serviceId?.trim() || !occurrenceId?.trim()) {
    return {
      success: false,
      message: "Dados inválidos para resolver a ocorrência.",
    };
  }

  try {
    const result = await prisma.serviceOccurrence.updateMany({
      where: {
        id: occurrenceId,
        serviceId,
        status: "pending",
      },
      data: {
        status: "resolved",
        resolvedAt: new Date(),
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "Ocorrência não encontrada ou já resolvida.",
      };
    }

    revalidatePath("/");
    revalidatePath("/servicos");
    revalidatePath(`/servicos/${serviceId}`);

    return {
      success: true,
      message: "Ocorrência resolvida com sucesso.",
    };
  } catch (error) {
    console.error("[CargoFlow] Erro ao resolver ocorrência:", error);

    return {
      success: false,
      message: "Não foi possível resolver a ocorrência.",
    };
  }
}
