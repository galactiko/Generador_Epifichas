type Props = {
  paciente: any;
};

export default function FactoresRiesgo({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2>Factores de Riesgo</h2>

      <hr />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <div className="card">
          <b>Drogas</b>
          <p>{paciente.Drogas}</p>
        </div>

        <div className="card">
          <b>Transfusión</b>
          <p>{paciente.Transfu}</p>
        </div>

        <div className="card">
          <b>Accidentes</b>
          <p>{paciente.Acc}</p>
        </div>

        <div className="card">
          <b>Violencia Sexual</b>
          <p>{paciente.VSexual}</p>
        </div>

        <div className="card">
          <b>Orientación</b>
          <p>{paciente.Identifica}</p>
        </div>

        <div className="card">
          <b>Trabajador Sexual</b>
          <p>{paciente.TrabSex}</p>
        </div>

        <div className="card">
          <b>Sexo por Dinero</b>
          <p>{paciente.SexoDinero}</p>
        </div>

        <div className="card">
          <b>PPL</b>
          <p>{paciente.PPL}</p>
        </div>
      </div>
    </div>
  );
}
