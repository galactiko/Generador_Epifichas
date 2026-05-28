type Props = {
  paciente: any;
};

export default function InformacionCompleta({ paciente }: Props) {
  if (!paciente) return null;
  return (
    <div>
      <h3>Información Completa</h3>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                backgroundColor: "#2563eb",
                color: "white",
                textAlign: "left",
              }}
            >
              Campo
            </th>

            <th
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                backgroundColor: "#2563eb",
                color: "white",
                textAlign: "left",
              }}
            >
              Valor
            </th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(paciente).map(([key, value]) => (
            <tr key={key}>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "8px",
                  fontWeight: "bold",
                  width: "35%",
                }}
              >
                {key}
              </td>

              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "8px",
                }}
              >
                {String(value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
    </div>
  );
}
