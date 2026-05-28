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
      <h3>Estado Epificha</h3>

      <br />

      {/* INPUT CÓDIGO */}

      <input
        className="input"
        type="text"
        placeholder="Código Epificha"
        value={codigoEpificha || paciente.codigo_epificha}
        onChange={(e) => setCodigoEpificha(e.target.value)}
      />

      <br />
      <br />

      {/* BOTÓN GUARDAR */}

      <button className="button" onClick={guardarCodigo}>
        Guardar Código
      </button>

      <br />
      <br />

      <button className="button" onClick={generarPDF}>
        Generar PDF
      </button>
      <br />
      <br />

      <button onClick={generarPDF}>Generar PDF</button>
      <br />
      <br />

      {/* ESTADO */}

      <p>
        <div>
          <b>Estado:</b>

          <span
            style={{
              marginLeft: "10px",

              padding: "6px 12px",

              borderRadius: "8px",

              color: "white",

              fontWeight: "bold",

              backgroundColor:
                paciente.estado_epificha === "COMPLETA" ? "green" : "orange",
            }}
          >
            {paciente.estado_epificha}
          </span>
        </div>
      </p>

      <hr />
    </div>
  );
}
