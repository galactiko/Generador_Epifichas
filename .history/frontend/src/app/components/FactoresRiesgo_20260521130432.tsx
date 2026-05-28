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
      <span className={activo ? "badge badge-danger" : "badge badge-success"}>
        {activo ? valor : "No"}
      </span>
    );
  };

  return (
    <div>
      <h2
        style={{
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
        <div className="info-card">
          <span className="info-label">Drogas</span>

          <BadgeEstado valor={paciente.Drogas} />
        </div>

        <div className="info-card">
          <span className="info-label">Transfusión</span>

          <BadgeEstado valor={paciente.Transfu} />
        </div>

        <div className="info-card">
          <span className="info-label">Accidentes</span>

          <BadgeEstado valor={paciente.Acc} />
        </div>

        <div className="info-card">
          <span className="info-label">Violencia Sexual</span>

          <BadgeEstado valor={paciente.VSexual} />
        </div>

        <div className="info-card">
          <span className="info-label">Orientación</span>

          <strong className="info-value">
            {paciente.Identifica || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Trabajador Sexual</span>

          <BadgeEstado valor={paciente.TrabSex} />
        </div>

        <div className="info-card">
          <span className="info-label">Sexo por Dinero</span>

          <BadgeEstado valor={paciente.SexoDinero} />
        </div>

        <div className="info-card">
          <span className="info-label">PPL</span>

          <BadgeEstado valor={paciente.PPL} />
        </div>
      </div>
    </div>
  );
}
