type Props = {
  paciente: any;
  codigoEpificha: string;
  setCodigoEpificha: any;
  guardarCodigo: any;
  generarPDF: any;
};

export default function EstadoEpificha({
  paciente,
  codigoEpificha,
  setCodigoEpificha,
  guardarCodigo,
  generarPDF,
}: Props) {
  if (!paciente) return null;

  return (
    <div>
      {/* INPUT CÓDIGO */}

      <input
        className="input"
        type="text"
        placeholder="Código Epificha"
        value={codigoEpificha || paciente.codigo_epificha || ""}
        onChange={(e) => setCodigoEpificha(e.target.value)}
        style={{
          width: "calc(100% - 28px)",
          marginTop: "10px",
        }}
      />

      <br />
      <br />

      {/* BOTÓN GUARDAR */}

      <button
        className="button"
        onClick={guardarCodigo}
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "14px",
        }}
      >
        Guardar Código
      </button>

      <br />
      <br />

      {/* BOTÓN PDF */}

      <button
        className="button"
        onClick={generarPDF}
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "14px",
        }}
      >
        Generar PDF
      </button>

      <br />
      <br />

      {/* ESTADO */}

      <div
        style={{
          marginTop: "10px",
          padding: "10px",
          borderRadius: "10px",

          background:
            paciente.estado_epificha === "COMPLETA" ? "#dcfce7" : "#fef3c7",

          color:
            paciente.estado_epificha === "COMPLETA" ? "#166534" : "#92400e",

          fontWeight: "bold",

          textAlign: "center",

          fontSize: "14px",
        }}
      >
        {paciente.estado_epificha || "PENDIENTE"}
      </div>
    </div>
  );
}
