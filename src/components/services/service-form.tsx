"use client";

import { useState, type FormEvent } from "react";

type StopType = "pickup" | "delivery" | "other";

type StopDraft = {
  key: string;
  type: StopType;
  description: string;
  address: string;
  scheduledAt: string;
};

const initialStops: StopDraft[] = [
  {
    key: "origin",
    type: "pickup",
    description: "Coleta",
    address: "",
    scheduledAt: "",
  },
  {
    key: "destination",
    type: "delivery",
    description: "Entrega",
    address: "",
    scheduledAt: "",
  },
];

const sectionClass =
  "mb-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_3px_12px_#172b4408] sm:p-6";

const fieldClass = "flex min-w-0 flex-col gap-2";

const labelClass = "text-[11px] font-bold text-[#48576a]";

const inputClass =
  "min-h-[43px] w-full rounded-lg border border-[#dfe5ec] bg-white px-3 py-2.5 text-xs text-[var(--text)] outline-none transition placeholder:text-[#a5afbb] focus:border-[var(--orange)] focus:ring-2 focus:ring-[#f28b321f]";

export function ServiceForm() {
  const [client, setClient] = useState("");
  const [notes, setNotes] = useState("");
  const [stops, setStops] = useState<StopDraft[]>(initialStops);
  const [feedback, setFeedback] = useState("");

  function updateStop(
    key: string,
    field: keyof Omit<StopDraft, "key">,
    value: string,
  ) {
    setStops((current) =>
      current.map((stop) =>
        stop.key === key ? { ...stop, [field]: value } : stop,
      ),
    );
    setFeedback("");
  }

  function addStop() {
    const intermediate: StopDraft = {
      key: crypto.randomUUID(),
      type: "other",
      description: "Parada intermediária",
      address: "",
      scheduledAt: "",
    };

    setStops((current) => [
      ...current.slice(0, -1),
      intermediate,
      current[current.length - 1],
    ]);
    setFeedback("");
  }

  function removeStop(key: string) {
    setStops((current) => current.filter((stop) => stop.key !== key));
    setFeedback("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(
      "Validação concluída! Os dados estão preenchidos, mas ainda não foram salvos. A persistência será integrada em uma próxima etapa.",
    );
  }

  return (
    <form className="w-full" onSubmit={handleSubmit}>
      <section className={sectionClass}>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <span className="text-[9px] font-extrabold tracking-[1.6px] text-[#e58a3d]">
              IDENTIFICAÇÃO
            </span>
            <h2 className="my-2 text-lg font-bold tracking-tight text-[var(--navy)]">
              Informações do serviço
            </h2>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Informe quem está solicitando o transporte.
            </p>
          </div>
          <span className="text-2xl font-extrabold text-[#e8edf3]">01</span>
        </div>

        <div className="grid grid-cols-1 gap-5">
          <div className={fieldClass}>
            <label className={labelClass} htmlFor="client">
              Cliente *
            </label>
            <input
              className={inputClass}
              id="client"
              name="client"
              value={client}
              onChange={(event) => {
                setClient(event.target.value);
                setFeedback("");
              }}
              placeholder="Nome da empresa ou cliente"
              required
            />
          </div>

          <div className={fieldClass}>
            <label className={labelClass} htmlFor="service-notes">
              Observações gerais
            </label>
            <textarea
              className={`${inputClass} min-h-[88px] resize-y`}
              id="service-notes"
              name="notes"
              value={notes}
              onChange={(event) => {
                setNotes(event.target.value);
                setFeedback("");
              }}
              placeholder="Informações adicionais sobre o serviço (opcional)"
              rows={3}
            />
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <span className="text-[9px] font-extrabold tracking-[1.6px] text-[#e58a3d]">
              PERCURSO
            </span>
            <h2 className="my-2 text-lg font-bold tracking-tight text-[var(--navy)]">
              Paradas do transporte
            </h2>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Defina os locais e horários previstos, na ordem da operação.
            </p>
          </div>
          <span className="text-2xl font-extrabold text-[#e8edf3]">02</span>
        </div>

        <div className="grid gap-4">
          {stops.map((stop, index) => (
            <article
              className="rounded-xl border border-[#e9edf2] bg-[#fcfdff] p-4 sm:p-5"
              key={stop.key}
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="grid size-[30px] shrink-0 place-items-center rounded-lg bg-[#fff1e4] text-xs font-extrabold text-[#d87b2e]">
                  {index + 1}
                </div>

                <div className="grid gap-1">
                  <strong className="text-xs text-[#35445a]">
                    {index === 0
                      ? "Origem / coleta"
                      : index === stops.length - 1
                        ? "Destino / entrega"
                        : `Parada intermediária ${index}`}
                  </strong>
                  <span className="text-[10px] text-[#9aa5b2]">
                    {index === 0
                      ? "Primeiro ponto da operação"
                      : index === stops.length - 1
                        ? "Último ponto da operação"
                        : "Etapa adicional do percurso"}
                  </span>
                </div>

                {index > 0 && index < stops.length - 1 && (
                  <button
                    className="ml-auto rounded-md border-0 bg-[#fff0ed] px-3 py-2 text-[10px] font-bold text-[#c65f50] transition hover:bg-[#ffe3de]"
                    type="button"
                    onClick={() => removeStop(stop.key)}
                  >
                    Remover
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className={fieldClass}>
                  <label
                    className={labelClass}
                    htmlFor={`description-${stop.key}`}
                  >
                    Atividade *
                  </label>
                  <input
                    className={inputClass}
                    id={`description-${stop.key}`}
                    value={stop.description}
                    onChange={(event) =>
                      updateStop(stop.key, "description", event.target.value)
                    }
                    placeholder="Ex.: Coleta de mercadoria"
                    required
                  />
                </div>

                <div className={fieldClass}>
                  <label
                    className={labelClass}
                    htmlFor={`address-${stop.key}`}
                  >
                    Endereço *
                  </label>
                  <input
                    className={inputClass}
                    id={`address-${stop.key}`}
                    value={stop.address}
                    onChange={(event) =>
                      updateStop(stop.key, "address", event.target.value)
                    }
                    placeholder="Cidade, estado ou endereço completo"
                    required
                  />
                </div>

                <div className={`${fieldClass} sm:col-span-2`}>
                  <label
                    className={labelClass}
                    htmlFor={`date-${stop.key}`}
                  >
                    Data e horário previstos *
                  </label>
                  <input
                    className={inputClass}
                    id={`date-${stop.key}`}
                    type="datetime-local"
                    value={stop.scheduledAt}
                    onChange={(event) =>
                      updateStop(stop.key, "scheduledAt", event.target.value)
                    }
                    required
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-dashed border-[#e9b17e] bg-[#fffaf5] px-3 py-2.5 text-[11px] font-bold text-[#c87835] transition hover:bg-[#fff1e4]"
          type="button"
          onClick={addStop}
        >
          <span className="text-lg">＋</span>
          Adicionar parada intermediária
        </button>
      </section>

      <div className="my-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <span className="text-[10px] text-[#929eac]">* Campos obrigatórios</span>
        <button
          className="inline-flex min-h-[43px] items-center justify-center gap-4 rounded-lg border-0 bg-[var(--navy)] px-5 text-[11px] font-bold text-white transition hover:bg-[var(--navy-light)]"
          type="submit"
        >
          Validar informações
          <span className="text-lg text-[var(--orange)]">→</span>
        </button>
      </div>

      {feedback && (
        <div
          className="mb-5 rounded-lg border border-[#cfe9da] bg-[#f1faf5] px-4 py-4 text-[#286b4c]"
          role="status"
        >
          <strong className="text-xs">Verificação concluída</strong>
          <p className="mt-1.5 text-[11px] leading-relaxed">{feedback}</p>
        </div>
      )}
    </form>
  );
}
