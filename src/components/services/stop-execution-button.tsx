"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { markServiceStopAsExecuted } from "@/app/servicos/[id]/actions";

interface StopExecutionButtonProps {
  serviceId: string;
  stopId: string;
}

export function StopExecutionButton({
  serviceId,
  stopId,
}: StopExecutionButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function handleExecution() {
    setMessage("");

    startTransition(async () => {
      const result = await markServiceStopAsExecuted(serviceId, stopId);
      setMessage(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={handleExecution}
        disabled={isPending}
        className="rounded-lg bg-[#d96f20] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#bd5e19] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Registrando..." : "Registrar realização"}
      </button>

      {message && (
        <p role="status" className="mt-2 text-sm text-slate-600">
          {message}
        </p>
      )}
    </div>
  );
}
