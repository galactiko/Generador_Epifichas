type Props = {
  paciente: any;
};

export default function FactoresRiesgo({ paciente }: Props) {
  if (!paciente) return null;

  const BadgeEstado = ({ valor }: any) => {
    const activo =
      valor &&
      valor !== "NO" &&
      valor !== "No" &&
      valor !== "NEGATIVO" &&
      valor !== "0";

    return (
      <span
        className={activo ? "badge badge-danger" : "badge badge-success"}
        style={{
          fontSize: "12px",
          padding: "6px 12px",
          marginTop: "4px",
          display: "inline-block",
        }}
      >
        {activo ? valor : "No"}
      </span>
    );
  };

  return (
    <div className="animate-fade-in-up">
      <h2
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--primary)",
          marginBottom: "20px",
        }}
      >
        Factores de Riesgo
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {/* DROGAS */}
        <div className="info-card">
          <span className="info-label">Drogas</span>

          <BadgeEstado valor={paciente.Drogas} />
        </div>

        {/* TRANSFUSIÓN */}
        <div className="info-card">
          <span className="info-label">Transfusión</span>

          <BadgeEstado valor={paciente.Transfu} />
        </div>

        {/* ACCIDENTES */}
        <div className="info-card">
          <span className="info-label">Accidentes</span>

          <BadgeEstado valor={paciente.Acc} />
        </div>

        {/* VIOLENCIA SEXUAL */}
        <div className="info-card">
          <span className="info-label">Violencia Sexual</span>

          <BadgeEstado valor={paciente.VSexual} />
        </div>

        {/* ORIENTACIÓN */}
        <div
          className="info-card"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span className="info-label">Orientación</span>

          <strong
            className="info-value"
            style={{
              marginTop: "4px",
              display: "block",
            }}
          >
            {paciente.Identifica || "Sin dato"}
          </strong>
        </div>

        {/* EMBARAZADA */}
        <div className="info-card">
          <span className="info-label">Embarazada</span>

          <BadgeEstado valor={paciente.Emb} />
        </div>

        {/* CONDICIÓN */}
        <div
          className="info-card"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span className="info-label">Condición del Paciente</span>

          <strong
            className="info-value"
            style={{
              marginTop: "4px",
              display: "block",
            }}
          >
            {paciente.Condicion || "Sin dato"}
          </strong>
        </div>

        {/* TRABAJADOR SEXUAL */}
        <div className="info-card">
          <span className="info-label">Trabajador Sexual</span>

          <BadgeEstado valor={paciente.TrabSex} />
        </div>

        {/* SEXO POR DINERO */}
        <div className="info-card">
          <span className="info-label">Sexo por Dinero</span>

          <BadgeEstado valor={paciente.SexoDinero} />
        </div>

        {/* PPL */}
        <div className="info-card">
          <span className="info-label">PPL</span>

          <BadgeEstado valor={paciente.PPL} />
        </div>
      </div>
    </div>
  );
}
