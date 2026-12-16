export type ServiceStatus =
  | "requested"
  | "registered"
  | "planned"
  | "executing"
  | "completed"
  | "cancelled";

export type StopType = "pickup" | "delivery" | "other";

export interface ServiceStop {
  id: string;
  sequence: number;
  type: StopType;
  description: string;
  address: string;
  scheduledAt: string;
  executedAt?: string;
  notes?: string;
}

export interface TransportService {
  id: string;
  client: string;
  status: ServiceStatus;
  stops: ServiceStop[];
  needsAttention: boolean;
  attentionReason?: string;
}

export const services: TransportService[] = [
  {
    id: "CF-2026-001",
    client: "Transportadora Horizonte",
    status: "executing",
    needsAttention: false,
    stops: [
      {
        id: "stop-001-1",
        sequence: 1,
        type: "pickup",
        description: "Coleta no centro de distribuição",
        address: "Duque de Caxias, RJ",
        scheduledAt: "2026-12-16T08:30:00",
      },
      {
        id: "stop-001-2",
        sequence: 2,
        type: "delivery",
        description: "Entrega ao destinatário",
        address: "Belo Horizonte, MG",
        scheduledAt: "2026-12-16T16:00:00",
      },
    ],
  },
  {
    id: "CF-2026-002",
    client: "Comercial São Lucas",
    status: "completed",
    needsAttention: false,
    stops: [
      {
        id: "stop-002-1",
        sequence: 1,
        type: "pickup",
        description: "Coleta da mercadoria",
        address: "Rio de Janeiro, RJ",
        scheduledAt: "2026-12-16T07:15:00",
      },
      {
        id: "stop-002-2",
        sequence: 2,
        type: "delivery",
        description: "Entrega ao cliente",
        address: "São Paulo, SP",
        scheduledAt: "2026-12-16T14:00:00",
      },
    ],
  },
  {
    id: "CF-2026-003",
    client: "Distribuidora Central",
    status: "executing",
    needsAttention: true,
    attentionReason: "Verificar ocorrência operacional",
    stops: [
      {
        id: "stop-003-1",
        sequence: 1,
        type: "pickup",
        description: "Coleta no fornecedor",
        address: "Nova Iguaçu, RJ",
        scheduledAt: "2026-12-16T10:00:00",
      },
      {
        id: "stop-003-2",
        sequence: 2,
        type: "delivery",
        description: "Entrega ao destinatário",
        address: "Petrópolis, RJ",
        scheduledAt: "2026-12-16T13:00:00",
      },
    ],
  },
  {
    id: "CF-2026-004",
    client: "Grupo Vale Verde",
    status: "planned",
    needsAttention: false,
    stops: [
      {
        id: "stop-004-1",
        sequence: 1,
        type: "pickup",
        description: "Coleta programada",
        address: "Niterói, RJ",
        scheduledAt: "2026-12-17T06:00:00",
      },
      {
        id: "stop-004-2",
        sequence: 2,
        type: "delivery",
        description: "Entrega programada",
        address: "Campinas, SP",
        scheduledAt: "2026-12-17T15:00:00",
      },
    ],
  },
];
