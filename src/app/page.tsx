const services = [
  {
    id: "CF-2026-001",
    client: "Transportadora Horizonte",
    origin: "Duque de Caxias, RJ",
    destination: "Belo Horizonte, MG",
    date: "16 dez, 08:30",
    status: "Em execução",
    type: "executing",
  },
  {
    id: "CF-2026-002",
    client: "Comercial São Lucas",
    origin: "Rio de Janeiro, RJ",
    destination: "São Paulo, SP",
    date: "16 dez, 07:15",
    status: "Concluído",
    type: "completed",
  },
  {
    id: "CF-2026-003",
    client: "Distribuidora Central",
    origin: "Nova Iguaçu, RJ",
    destination: "Petrópolis, RJ",
    date: "16 dez, 10:00",
    status: "Atenção",
    type: "attention",
  },
  {
    id: "CF-2026-004",
    client: "Grupo Vale Verde",
    origin: "Niterói, RJ",
    destination: "Campinas, SP",
    date: "17 dez, 06:00",
    status: "Planejado",
    type: "planned",
  },
];

const metrics = [
  {
    label: "Total de serviços",
    value: "128",
    detail: "Serviços registrados",
    icon: "▤",
    color: "blue",
  },
  {
    label: "Em execução",
    value: "32",
    detail: "Operações em andamento",
    icon: "↗",
    color: "orange",
  },
  {
    label: "Concluídos",
    value: "84",
    detail: "Serviços finalizados",
    icon: "✓",
    color: "green",
  },
  {
    label: "Precisam de atenção",
    value: "12",
    detail: "Verificações necessárias",
    icon: "!",
    color: "red",
  },
];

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

function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand />

      <div className="sidebar-section-label">MENU PRINCIPAL</div>

      <nav className="sidebar-nav" aria-label="Menu principal">
        <div className="nav-item active">
          <span className="nav-icon">▦</span>
          <span>Visão geral</span>
        </div>
        <div className="nav-item">
          <span className="nav-icon">▤</span>
          <span>Serviços</span>
          <span className="nav-count">128</span>
        </div>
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

function StatusBadge({ type, children }: { type: string; children: string }) {
  return <span className={`status-badge ${type}`}>{children}</span>;
}

function Dashboard() {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content" id="visao-geral">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Início</span>
            <span className="breadcrumb-separator">/</span>
            <strong>Visão geral</strong>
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
              <span className="eyebrow">PAINEL OPERACIONAL</span>
              <h1>Visão geral da operação</h1>
              <p>
                Acompanhe os serviços de transporte e mantenha tudo no caminho
                certo.
              </p>
            </div>
            <div className="date-card">
              <span className="date-icon">▦</span>
              <div>
                <strong>16 de dezembro de 2026</strong>
                <span>Quarta-feira</span>
              </div>
            </div>
          </section>

          <section className="metrics-grid" aria-label="Indicadores operacionais">
            {metrics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <div className="metric-top">
                  <span className="metric-label">{metric.label}</span>
                  <span className={`metric-icon ${metric.color}`}>
                    {metric.icon}
                  </span>
                </div>
                <strong className="metric-value">{metric.value}</strong>
                <span className="metric-detail">{metric.detail}</span>
              </article>
            ))}
          </section>

          <section className="attention-panel">
            <div className="attention-icon">!</div>
            <div className="attention-copy">
              <strong>Existem serviços que precisam de atenção</strong>
              <span>
                Há 12 serviços sinalizados para verificação da equipe
                operacional.
              </span>
            </div>
            <span className="attention-arrow">→</span>
          </section>

          <section className="services-section" id="servicos">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ACOMPANHAMENTO</span>
                <h2>Serviços recentes</h2>
                <p>Uma visão rápida das últimas movimentações.</p>
              </div>
              <span className="records-label">4 registros demonstrativos</span>
            </div>

            <div className="table-container">
              <table className="services-table">
                <thead>
                  <tr>
                    <th>IDENTIFICAÇÃO</th>
                    <th>CLIENTE</th>
                    <th>ORIGEM E DESTINO</th>
                    <th>DATA</th>
                    <th>SITUAÇÃO</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service.id}>
                      <td>
                        <strong className="service-id">{service.id}</strong>
                      </td>
                      <td className="client-name">{service.client}</td>
                      <td>
                        <div className="route-cell">
                          <span>{service.origin}</span>
                          <span className="route-arrow">↓</span>
                          <span>{service.destination}</span>
                        </div>
                      </td>
                      <td className="date-cell">{service.date}</td>
                      <td>
                        <StatusBadge type={service.type}>
                          {service.status}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>
              <strong>CargoFlow</strong> — Cada serviço no caminho certo.
            </span>
            <span>Projeto em desenvolvimento</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  return <Dashboard />;
}
