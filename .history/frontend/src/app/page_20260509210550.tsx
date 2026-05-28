"use client";

import { useState } from "react";

export default function HomePage() {

  const [nhc, setNhc] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const [resultado, setResultado] = useState<any>(null);

  const buscarPaciente = async () => {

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

  return (

    <div style={{ padding: "30px" }}>

      <h1>Generador Epifichas</h1>

      <br />

      <input
        type="text"
        placeholder="NHC"
        value={nhc}
        onChange={(e) => setNhc(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={fechaInicio}
        onChange={(e) => setFechaInicio(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={fechaFin}
        onChange={(e) => setFechaFin(e.target.value)}
      />

      <br /><br />

      <button onClick={buscarPaciente}>
        Buscar
      </button>

      <br /><br />

      <pre>
        {JSON.stringify(resultado, null, 2)}
      </pre>

    </div>
  );
}