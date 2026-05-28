type Props = {
  historial: any[];
  cargarPacienteHistorial: any;
};

export default function HistorialPacientes({
  historial,
  cargarPacienteHistorial,
}: Props) {
  return (
    <div className="card">
      <h2>Historial Pacientes</h2>

      <div className="card">
        <h2>Historial Pacientes</h2>

        <div
          style={{
            overflowX: "auto",
            marginTop: "20px",
          }}
        >
          <table className="tabla-moderna">
            <thead>
              <tr>
                <th>NHC</th>
                <th>Código Epificha</th>
                <th>Acción</th>
              </tr>
            </thead>

            <tbody>
              {historial.map((item, index) => (
                <tr key={index}>
                  <td>{item.nhc}</td>

                  <span
                    className={
                      item.codigo_epificha
                        ? "badge badge-success"
                        : "badge badge-warning"
                    }
                  >
                    {item.codigo_epificha ? "Completa" : "Pendiente"}
                  </span>

                  <td>
                    <button
                      className="button"
                      onClick={() => cargarPacienteHistorial(item.nhc)}
                    >
                      Abrir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
