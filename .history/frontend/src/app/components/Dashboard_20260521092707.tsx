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
        <h2
          style={{
            margin: "8px 0 0 0",
            fontSize: "28px",
          }}
        >
          {dashboard?.total || 0}
        </h2>
      </div>

      <div className="card">
        <h3>Completas</h3>
        <h2
          style={{
            margin: "8px 0 0 0",
            fontSize: "28px",
          }}
        >
          {dashboard?.completas || 0}
        </h2>
      </div>

      <div className="card">
        <h3>Pendientes</h3>
        <h2
          style={{
            margin: "8px 0 0 0",
            fontSize: "28px",
          }}
        >
          {dashboard?.pendientes || 0}
        </h2>
      </div>

      <div className="card">
        <h3>Sin Código</h3>
        <h2
          style={{
            margin: "8px 0 0 0",
            fontSize: "28px",
          }}
        >
          {dashboard?.sin_codigo || 0}
        </h2>
      </div>
    </div>
  );
}
