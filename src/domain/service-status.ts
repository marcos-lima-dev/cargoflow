import type { ServiceStatus } from "@/domain/services";

export const allowedStatusTransitions: Record<ServiceStatus, ServiceStatus[]> = {
  requested: ["registered", "cancelled"],
  registered: ["planned", "cancelled"],
  planned: ["executing", "cancelled"],
  executing: ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};
