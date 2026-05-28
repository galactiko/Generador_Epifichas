import { FaEye } from "react-icons/fa";

type Props = {
  historial: any[];
  cargarPacienteHistorial: any;
};

export default function HistorialPacientes({
  historial,
  cargarPacienteHistorial,
}: Props) {
  return (
    <div className="card animate-fade-in-up">
      <h2
        style={{
          color: "var(--primary)",
          fontWeight: 700,
          fontSize: "20px",
          borderBottom: "1px solid var(--border-color)",
          paddingBottom: "12px",
          marginBottom: "20px",
        }}
      >
        Historial Pacientes
      </h2>

      <div
        style={{
          overflowX: "auto",
          marginTop: "10px",
        }}
      >
        {historial.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "20px",
              color: "var(--text-muted)",
              fontSize: "15px",
              fontWeight: 500,
            }}
          >
            No hay pacientes en el historial.
          </div>
        ) : (
          <table className="tabla-moderna">
            <thead>
              <tr>
                <th>NHC</th>
                <th>Código Epificha</th>
                <th>Estado</th>
                <th>PDF</th>
                <th>Acción</th>
              </tr>
            </thead>

            <tbody>
              {historial.map((item, index) => (
                <tr key={index}>
                  {/* NHC */}
                  <td
                    style={{
                      fontWeight: 600,
                      color: "var(--text-main)",
                    }}
                  >
                    {item.nhc}
                  </td>

                  {/* CÓDIGO */}
                  <td>
                    <span
                      className={
                        item.codigo_epificha
                          ? "badge badge-success"
                          : "badge badge-warning"
                      }
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                      }}
                    >
                      {item.codigo_epificha || "Pendiente"}
                    </span>
                  </td>

                  {/* ESTADO */}
                  <td>
                    <span
                      className={
                        item.codigo_epificha
                          ? "badge badge-success"
                          : "badge badge-warning"
                      }
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                      }}
                    >
                      {item.codigo_epificha ? "COMPLETA" : "PENDIENTE"}
                    </span>
                  </td>

                  {/* PDF */}
                  <td>
                    {item.codigo_epificha ? (
                      <button
                        className="button btn-slate"
                        onClick={() =>
                          window.open(
                            `http://127.0.0.1:8000/pdfs/${item.nhc}.pdf`,
                            "_blank",
                          )
                        }
                        style={{
                          padding: "6px 12px",
                          fontSize: "12px",
                          borderRadius: "8px",
                        }}
                      >
                        <FaEye />
                      </button>
                    ) : (
                      <span
                        style={{
                          color: "var(--text-muted)",
                        }}
                      >
                        —
                      </span>
                    )}
                  </td>

                  {/* ACCIÓN */}
                  <td>
                    <button
                      className="button btn-purple"
                      onClick={() => cargarPacienteHistorial(item.nhc)}
                      style={{
                        padding: "6px 14px",
                        fontSize: "12px",
                        borderRadius: "8px",
                      }}
                    >
                      Abrir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
