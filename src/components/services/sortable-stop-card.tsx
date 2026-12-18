"use client";

import type { ReactNode } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type SortableStopCardProps = {
  id: string;
  disabled?: boolean;
  children: ReactNode;
};

export function SortableStopCard({
  id,
  disabled = false,
  children,
}: SortableStopCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled });

  return (
    <article
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        position: "relative",
        zIndex: isDragging ? 10 : undefined,
      }}
      className="rounded-xl border border-[#e9edf2] bg-[#fcfdff] p-4 sm:p-5"
    >
      {!disabled && (
        <button
          ref={setActivatorNodeRef}
          type="button"
          {...attributes}
          {...listeners}
          aria-label="Reordenar parada intermediária"
          title="Arraste para mudar a posição ou use as setas do teclado"
          className="absolute right-4 top-3 grid size-8 cursor-grab touch-none place-items-center rounded-lg text-lg text-slate-400 transition hover:bg-orange-50 hover:text-orange-600 active:cursor-grabbing"
        >
          ⠿
        </button>
      )}
      {children}
    </article>
  );
}
