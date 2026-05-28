"use client";

// ======================================================
// IMPORTACIONES
// ======================================================

// Hook para manejar estados en React
import { useState } from "react";

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

export default function HomePage() {
  // ======================================================
  // ESTADOS DEL FORMULARIO
  // ======================================================

  // NHC ingresado por el usuario
  const [nhc, setNhc] = useState("");

  // Fecha inicio del filtro
  const [fechaInicio, setFechaInicio] = useState("");

  // Fecha fin del filtro
  const [fechaFin, setFechaFin] = useState("");

  // Resultado completo que devuelve la API
  const [resultado, setResultado] = useState<any>(null);

  // Código de epificha ingresado manualmente
  const [codigoEpificha, setCodigoEpificha] = useState("");

  // ======================================================
  // FUNCIÓN BUSCAR PACIENTE
  // ======================================================

  const buscarPaciente = async () => {
    try {
      // Consumimos el endpoint del backend Django
      const response = await fetch(
        `http://127.0.0.1:8000/buscar-paciente/?nhc=${nhc}&fecha_inicio=${fechaInicio}&fecha_fin=${fechaFin}`,
      );

      // Convertimos respuesta a JSON
      const data = await response.json();

      // Guardamos resultado en estado React
      setResultado(data);
    } catch (error) {
      console.error("Error buscando paciente:", error);
    }
  };

  // ======================================================
  // PACIENTE ACTUAL
  // ======================================================

  // Tomamos el primer resultado encontrado
  const paciente =
    resultado?.resultados?.length > 0 ? resultado.resultados[0] : null;

  // ======================================================
  // FUNCIÓN GUARDAR CÓDIGO EPIFICHA
  // ======================================================

  const guardarCodigo = async () => {
    try {
      // Validamos que exista paciente cargado
      if (!paciente) return;

      // Consumimos endpoint backend
      const response = await fetch("http://127.0.0.1:8000/guardar-codigo/", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        // Enviamos datos al backend
        body: JSON.stringify({
          nhc: paciente.NoExpedienteClinico,
          codigo_epificha: codigoEpificha,
        }),
      });

      // Convertimos respuesta a JSON
      const data = await response.json();

      // Mensaje visual
      alert(data.message);
    } catch (error) {
      console.error("Error guardando código:", error);
    }
  };

  // ======================================================
  // VALIDACIÓN DE ESTADO
  // ======================================================

  // Una epificha está completa si:
  // - Tiene CD4
  // - Tiene CV
  // - Tiene código epificha

  // ======================================================
  // RENDER PRINCIPAL
  // ======================================================

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      {/* ======================================================
          TÍTULO
      ====================================================== */}

      <h1>Generador de Epifichas</h1>

      <hr />

      <br />

      {/* ======================================================
          FORMULARIO DE BÚSQUEDA
      ====================================================== */}

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {/* INPUT NHC */}
        <input
          type="text"
          placeholder="NHC"
          value={nhc}
          onChange={(e) => setNhc(e.target.value)}
        />

        {/* INPUT FECHA INICIO */}
        <input
          aria-label="Fecha Inicio"
          title="Fecha Inicio"
          type="date"
          value={fechaInicio}
          onChange={(e) => setFechaInicio(e.target.value)}
        />

        {/* INPUT FECHA FIN */}
        <input
          aria-label="Fecha Fin"
          title="Fecha Fin"
          type="date"
          value={fechaFin}
          onChange={(e) => setFechaFin(e.target.value)}
        />

        {/* BOTÓN BUSCAR */}
        <button onClick={buscarPaciente}>Buscar</button>
      </div>

      <br />

      {/* ======================================================
          FICHA DEL PACIENTE
      ====================================================== */}

      {paciente && (
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginTop: "20px",
            backgroundColor: "#f8f8f8",
          }}
        >
          <h2>Ficha del Paciente</h2>

          <hr />

          {/* ======================================================
    DATOS GENERALES
====================================================== */}

          <h3>Datos Generales</h3>

          <p>
            <b>NHC:</b> {paciente.NoExpedienteClinico}
          </p>

          <p>
            <b>CUI:</b> {paciente.CUI}
          </p>

          <p>
            <b>Sexo:</b> {paciente.Sexo}
          </p>

          <p>
            <b>Fecha Nacimiento:</b> {paciente.FechaNac}
          </p>

          <p>
            <b>Edad:</b> {paciente.Edad}
          </p>

          <p>
            <b>Nacionalidad:</b> {paciente.Nacionalidad}
          </p>

          <p>
            <b>Pueblo:</b> {paciente.Pueblo}
          </p>

          <p>
            <b>Estado Civil:</b> {paciente.EstadoCivil}
          </p>

          <p>
            <b>Escolaridad:</b> {paciente.Escolaridad}
          </p>

          <hr />

          {/* ======================================================
    RESIDENCIA
====================================================== */}

          <h3>Residencia</h3>

          <p>
            <b>País:</b> {paciente.Pais2}
          </p>

          <p>
            <b>Departamento:</b> {paciente.Depto2}
          </p>

          <p>
            <b>Municipio:</b> {paciente.Municipio2}
          </p>

          <hr />

          {/* ======================================================
    FACTORES DE RIESGO
====================================================== */}

          <h3>Factores de Riesgo</h3>

          <p>
            <b>Drogas:</b> {paciente.Drogas}
          </p>

          <p>
            <b>Transfusión:</b> {paciente.Transfu}
          </p>

          <p>
            <b>Accidentes:</b> {paciente.Acc}
          </p>

          <p>
            <b>Vida Sexual:</b> {paciente.VSexual}
          </p>

          <p>
            <b>Orientación:</b> {paciente.Identifica}
          </p>

          <p>
            <b>Trabajador/a Sexual:</b> {paciente.TrabSex}
          </p>

          <p>
            <b>Sexo por Dinero:</b> {paciente.SexoDinero}
          </p>

          <p>
            <b>PPL:</b> {paciente.PPL}
          </p>

          <hr />

          {/* ======================================================
              LABORATORIOS
          ====================================================== */}

          <h3>Laboratorios</h3>

          <p>
            <b>CD4:</b> {paciente.CD4}
          </p>

          <p>
            <b>Carga Viral:</b> {paciente.CV}
          </p>

          <p>
            <b>Fecha Diagnóstico:</b> {paciente.FechaDiag}
          </p>

          <hr />

          {/* ======================================================
              TARV
          ====================================================== */}

          <h3>TARV</h3>

          <p>
            <b>TARV:</b> {paciente.TARV}
          </p>

          <p>
            <b>Fecha TARV:</b> {paciente.FechaTARV}
          </p>

          <p>
            <b>Esquema:</b> {paciente.Esquema}
          </p>

          <hr />

          {/* ======================================================
              EPIFICHA
          ====================================================== */}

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
            <b>Estado:</b>
            {paciente.estado_epificha}
          </p>
        </div>
      )}
    </div>
  );
}
