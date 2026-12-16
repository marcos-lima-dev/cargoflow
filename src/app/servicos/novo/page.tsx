import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ServiceForm } from "@/components/services/service-form";

export default function NewServicePage() {
  return (
    <AppShell active="services">
      <header className="topbar">
        <div className="breadcrumb">
          <Link href="/">Início</Link>
          <span className="breadcrumb-separator">/</span>
          <strong>Novo serviço</strong>
        </div>

        <div className="topbar-right">
          <span className="environment-label">
            <span className="environment-dot" />
            DEMONSTRAÇÃO
          </span>
          <div className="avatar">OP</div>
        </div>
      </header>

      <div className="dashboard-content">
        <section className="welcome-section">
          <div>
            <span className="eyebrow">GESTÃO DE TRANSPORTE</span>
            <h1>Novo serviço</h1>
            <p>
              Registre as informações e organize as etapas da operação.
            </p>
          </div>
        </section>

        <ServiceForm />

        <footer className="dashboard-footer">
          <span>
            <strong>CargoFlow</strong> — Cada serviço no caminho certo.
          </span>
          <span>Projeto em desenvolvimento</span>
        </footer>
      </div>
    </AppShell>
  );
}
