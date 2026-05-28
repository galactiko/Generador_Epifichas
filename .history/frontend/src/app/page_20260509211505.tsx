"use client";

import { useState } from "react";

export default function HomePage() {

  const [nhc, setNhc] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const [resultado, setResultado] = useState<any>(null);
  const [codigoEpificha, setCodigoEpificha] = useState("");
  const buscarPaciente = async () => {
  const guardarCodigo = async () => {

  try {

    if (!paciente) return;

    const response = await fetch(
      "http://127.0.0.1:8000/guardar-codigo/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nhc: paciente.NoExpedienteClinico,
          codigo_epificha: codigoEpificha,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);

  } catch (error) {

    console.error(error);

  }
};
    try {

      const response = await fetch(
        `http://127.0.0.1:8000/buscar-paciente/?nhc=${nhc}&fecha_inicio=${fechaInicio}&fecha_fin=${fechaFin}`
      );

      const data = await response.json();

      setResultado(data);

    } catch (error) {

      console.error(error);

    }
  };

  const paciente =
    resultado?.resultados?.length > 0
      ? resultado.resultados[0]
      : null;

  return (

    <div style={{ padding: "30px", fontFamily: "Arial" }}>

      <h1>Generador de Epifichas</h1>

      <hr />

      <br />

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

        <input
          type="text"
          placeholder="NHC"
          value={nhc}
          onChange={(e) => setNhc(e.target.value)}
        />

        <input
          type="date"
          value={fechaInicio}
          onChange={(e) => setFechaInicio(e.target.value)}
        />

        <input
          type="date"
          value={fechaFin}
          onChange={(e) => setFechaFin(e.target.value)}
        />

        <button onClick={buscarPaciente}>
          Buscar
        </button>

      </div>

      <br />

      {paciente && (

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginTop: "20px",
            backgroundColor: "#f8f8f8"
          }}
        >

          <h2>Ficha del Paciente</h2>

          <hr />

          <p><b>NHC:</b> {paciente.NoExpedienteClinico}</p>

          <p><b>CUI:</b> {paciente.CUI}</p>

          <p><b>Sexo:</b> {paciente.Sexo}</p>

          <p><b>Fecha Nacimiento:</b> {paciente.FechaNac}</p>

          <p><b>Edad:</b> {paciente.Edad}</p>

          <p><b>Municipio:</b> {paciente.Municipio2}</p>

          <p><b>Estado Civil:</b> {paciente.EstadoCivil}</p>

          <p><b>Escolaridad:</b> {paciente.Escolaridad}</p>

          <hr />

          <h3>Laboratorios</h3>

          <p><b>CD4:</b> {paciente.CD4}</p>

          <p><b>Carga Viral:</b> {paciente.CV}</p>

          <p><b>Fecha Diagnóstico:</b> {paciente.FechaDiag}</p>

          <hr />

          <h3>TARV</h3>

          <p><b>TARV:</b> {paciente.TARV}</p>

          <p><b>Fecha TARV:</b> {paciente.FechaTARV}</p>

          <p><b>Esquema:</b> {paciente.Esquema}</p>

          <hr />

          <h3>Estado Epificha</h3>
          <br />

<input
  type="text"
  placeholder="Código Epificha"
  value={codigoEpificha}
  onChange={(e) => setCodigoEpificha(e.target.value)}
/>

<br /><br />

<button onClick={guardarCodigo}>
  Guardar Código
</button>
          <p>
            <b>Estado:</b>{" "}
            {paciente.CD4 && paciente.CV
              ? "LISTA PARA EPIFICHA"
              : "PENDIENTE"}
          </p>

        </div>

      )}

    </div>
  );
}