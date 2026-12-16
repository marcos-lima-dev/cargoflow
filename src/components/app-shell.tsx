import Link from "next/link";
import type { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
  active?: "overview" | "services";
};

function Brand() {
  return (
    <div className="brand">
      <div className="brand-mark">C</div>
      <div>
        <strong>CargoFlow</strong>
        <span>GESTÃO DE TRANSPORTE</span>
      </div>
    </div>
  );
}

function Sidebar({ active }: { active: AppShellProps["active"] }) {
  return (
    <aside className="sidebar">
      <Brand />

      <div className="sidebar-section-label">MENU PRINCIPAL</div>

      <nav className="sidebar-nav" aria-label="Menu principal">
        <Link
          href="/"
          className={`nav-item ${active === "overview" ? "active" : ""}`}
        >
          <span className="nav-icon">▦</span>
          <span>Visão geral</span>
        </Link>

        <Link
          href="/servicos/novo"
          className={`nav-item ${active === "services" ? "active" : ""}`}
        >
          <span className="nav-icon">▤</span>
          <span>Serviços</span>
        </Link>

        <div className="nav-item">
          <span className="nav-icon">♧</span>
          <span>Clientes</span>
        </div>

        <div className="nav-item">
          <span className="nav-icon">▱</span>
          <span>Frota</span>
        </div>

        <div className="nav-item">
          <span className="nav-icon">◉</span>
          <span>Ocorrências</span>
          <span className="nav-dot" />
        </div>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-status">
          <span className="status-pulse" />
          <div>
            <strong>Ambiente de demonstração</strong>
            <span>Dados ilustrativos</span>
          </div>
        </div>
        <div className="sidebar-footer">CargoFlow · Versão inicial</div>
      </div>
    </aside>
  );
}

export function AppShell({ children, active }: AppShellProps) {
  return (
    <div className="app-shell">
      <Sidebar active={active} />
      <div className="main-content">{children}</div>
    </div>
  );
}
