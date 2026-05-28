type Props = {
  dashboard: any;
};

export default function Dashboard({ dashboard }: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        marginTop: "14px",
      }}
    >
      <div className="dashboard-mini-card">
        <span>Total PDFs</span>
        <strong>{dashboard?.total || 0}</strong>
      </div>

      <div className="dashboard-mini-card">
        <span>Completas</span>
        <strong>{dashboard?.completas || 0}</strong>
      </div>

      <div className="dashboard-mini-card">
        <span>Pendientes</span>
        <strong>{dashboard?.pendientes || 0}</strong>
      </div>

      <div className="dashboard-mini-card">
        <span>Sin Código</span>
        <strong>{dashboard?.sin_codigo || 0}</strong>
      </div>
    </div>
  );
}
