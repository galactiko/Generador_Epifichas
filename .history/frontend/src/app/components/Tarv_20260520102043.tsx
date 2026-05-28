type Props = {
  paciente: any;
};

export default function Tarv({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2>Clasificación y TARV</h2>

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
          <b>Fecha Diagnóstico</b>
          <p>{paciente.FechaDiag}</p>
        </div>

        <div className="card">
          <b>Paciente Vinculado UAI</b>
          <h3>{paciente.Vinculado}</h3>
        </div>

        <div className="card">
          <b>Fecha Vinculación</b>
          <p>{paciente.FechaVinc}</p>
        </div>

        <div className="card">
          <b>Número Carné</b>
          <p>{paciente.NumCarne}</p>
        </div>

        <div className="card">
          <b>Nombre UAI</b>
          <p>{paciente.NomUAI}</p>
        </div>

        <div className="card">
          <b>TARV</b>
          <h2>{paciente.TARV}</h2>
        </div>

        <div className="card">
          <b>Fecha TARV</b>
          <p>{paciente.FechaTARV}</p>
        </div>

        <div className="card">
          <b>Esquema</b>
          <p>{paciente.Esquema}</p>
        </div>
      </div>
    </div>
  );
}
