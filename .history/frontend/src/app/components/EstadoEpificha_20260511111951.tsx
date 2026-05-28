type Props = {
  paciente: any;
  codigoEpificha: string;
  setCodigoEpificha: any;
  guardarCodigo: any;
};

export default function EstadoEpificha({
  paciente,
  codigoEpificha,
  setCodigoEpificha,
  guardarCodigo,
}: Props) {
  if (!paciente) return null;
  return (
    <div>
      <h3>Estado Epificha</h3>

      <br />

      {/* INPUT CÓDIGO */}

      <input
        type="text"
        placeholder="Código Epificha"
        value={codigoEpificha || paciente.codigo_epificha}
        onChange={(e) => setCodigoEpificha(e.target.value)}
      />

      <br />
      <br />

      {/* BOTÓN GUARDAR */}

      <button onClick={guardarCodigo}>Guardar Código</button>

      <br />
      <br />

      {/* ESTADO */}

      <p>
        <b>Estado:</b> {paciente.estado_epificha}
      </p>

      <hr />
    </div>
  );
}
