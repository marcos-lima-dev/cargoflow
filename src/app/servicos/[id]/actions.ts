"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { ServiceStatus } from "@/domain/services";
import { allowedStatusTransitions } from "@/domain/service-status";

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
): Promise<{ success: boolean; message: string }> {
  if (!serviceId?.trim() || !validStatuses.has(nextStatus)) {
    return {
      success: false,
      message: "Dados inválidos para atualização do serviço.",
    };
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
  } catch {
    return {
      success: false,
      message: "Não foi possível atualizar o status. Tente novamente.",
    };
  }
}
