type Props = {
  dashboard: any;
};

export default function Dashboard({ dashboard }: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px",
        flexWrap: "wrap",
      }}
    >
      <div className="card">
        <h3>Total PDFs</h3>
        <h1>{dashboard?.total || 0}</h1>
      </div>

      <div className="card">
        <h3>Completas</h3>
        <h1>{dashboard?.completas || 0}</h1>
      </div>

      <div className="card">
        <h3>Pendientes</h3>
        <h1>{dashboard?.pendientes || 0}</h1>
      </div>

      <div className="card">
        <h3>Sin Código</h3>
        <h1>{dashboard?.sin_codigo || 0}</h1>
      </div>
    </div>
  );
}
