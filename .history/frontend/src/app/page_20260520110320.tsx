"use client";

// ======================================================
// IMPORTACIONES
// ======================================================
import DatosGenerales from "./components/DatosGenerales";
import Laboratorios from "./components/Laboratorios";
import Tarv from "./components/Tarv";
import EstadoEpificha from "./components/EstadoEpificha";
import FactoresRiesgo from "./components/FactoresRiesgo";
import InformacionCompleta from "./components/InformacionCompleta";
import Demografica from "./components/Demografica";
import Institucional from "./components/Institucional";
// Hook para manejar estados en React
import { useEffect, useState } from "react";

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
  //const [fechaInicio, setFechaInicio] = useState("");

  // Fecha fin del filtro
  //const [fechaFin, setFechaFin] = useState("");

  // Resultado completo que devuelve la API
  const [resultado, setResultado] = useState<any>(null);

  // Código de epificha ingresado manualmente
  const [codigoEpificha, setCodigoEpificha] = useState("");
  const [historial, setHistorial] = useState<any[]>([]);
  const [dashboard, setDashboard] = useState<any>(null);
  const [tabActiva, setTabActiva] = useState("identificacion");
  // ======================================================
  // FUNCIÓN BUSCAR PACIENTE
  // ======================================================

  const buscarPaciente = async () => {
    try {
      // Consumimos el endpoint del backend Django
      const response = await fetch(
        `http://127.0.0.1:8000/buscar-paciente/?nhc=${nhc}`,
      );

      // Convertimos respuesta a JSON
      const data = await response.json();

      // Guardamos resultado en estado React
      setResultado(data);
      setTabActiva("identificacion");
    } catch (error) {
      console.error("Error buscando paciente:", error);
    }
  };

  // ======================================================
  // CARGAR PACIENTE DESDE HISTORIAL
  // ======================================================

  const cargarPacienteHistorial = async (nhcHistorial: string) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/buscar-paciente/?nhc=${nhcHistorial}`,
      );

      const data = await response.json();

      setResultado(data);
      setTabActiva("identificacion");
      setNhc(nhcHistorial);
    } catch (error) {
      console.error(error);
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

      // Recargar historial
      cargarHistorial();
    } catch (error) {
      console.error("Error guardando código:", error);
    }
  };

  // ======================================================
  // GENERAR PDF
  // ======================================================

  const generarPDF = async () => {
    try {
      if (!paciente) return;

      const url =
        `http://127.0.0.1:8000/generar-pdf/?` +
        `nhc=${paciente.NoExpedienteClinico}` +
        `&estado=${paciente.estado_epificha}` +
        `&cd4=${paciente.CD4}` +
        `&cv=${paciente.CV}` +
        `&codigo_epificha=${codigoEpificha}`;

      // Abrir PDF en nueva pestaña
      window.open(url, "_blank");
    } catch (error) {
      console.error("Error generando PDF:", error);
    }
  };
  // ======================================================
  // CARGAR HISTORIAL
  // ======================================================

  const cargarHistorial = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/historial-pacientes/",
      );

      const data = await response.json();

      setHistorial(data.resultados || []);
    } catch (error) {
      console.error("Error cargando historial:", error);
    }
  };
  // ======================================================
  // CARGAR DASHBOARD
  // ======================================================

  const cargarDashboard = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/dashboard/");

      const data = await response.json();

      setDashboard(data);
    } catch (error) {
      console.error("Error dashboard:", error);
    }
  };
  // ======================================================
  // USE EFFECT INICIAL
  // ======================================================

  useEffect(() => {
    cargarHistorial();
    cargarDashboard();
  }, []);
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
    <div className="container">
      {/* ======================================================
        TÍTULO
    ====================================================== */}
      {/* ======================================================
          DASHBOARD
      ====================================================== */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* ======================================================
          TABS EPIFICHA
      ====================================================== */}

        <div className="card">
          <h3>Total PDFs</h3>
          <h1>{dashboard?.total || 0}</h1>
        </div>

        <div className="card">
          <h3>Completas</h3>
          <h1>{dashboard?.completas || 0}</h1>
        </div>

        <div className="card">
          <h3>Pendientes</h3>
          <h1>{dashboard?.pendientes || 0}</h1>
        </div>

        <div className="card">
          <h3>Sin Código</h3>
          <h1>{dashboard?.sin_codigo || 0}</h1>
        </div>
      </div>
      <h1>Generador de Epifichas</h1>
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <button
          className={
            tabActiva === "identificacion" ? "button button-active" : "button"
          }
          onClick={() => setTabActiva("identificacion")}
        >
          Identificación
        </button>

        <button
          className={
            tabActiva === "institucional" ? "button button-active" : "button"
          }
          onClick={() => setTabActiva("institucional")}
        >
          Institucional
        </button>

        <button
          className={
            tabActiva === "demografica" ? "button button-active" : "button"
          }
          onClick={() => setTabActiva("demografica")}
        >
          Demográfica
        </button>

        <button
          className={tabActiva === "riesgo" ? "button button-active" : "button"}
          onClick={() => setTabActiva("riesgo")}
        >
          Riesgo
        </button>

        <button
          className={
            tabActiva === "laboratorio" ? "button button-active" : "button"
          }
          onClick={() => setTabActiva("laboratorio")}
        >
          Laboratorio
        </button>

        <button
          className={
            tabActiva === "clasificacion" ? "button button-active" : "button"
          }
          onClick={() => setTabActiva("clasificacion")}
        >
          Clasificación
        </button>
      </div>
      <hr />

      <br />

      {/* ======================================================
          FORMULARIO DE BÚSQUEDA
      ====================================================== */}

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          className="input"
          type="text"
          placeholder="NHC"
          value={nhc}
          onChange={(e) => setNhc(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              buscarPaciente();
            }
          }}
        />

        <button className="button" onClick={buscarPaciente}>
          Buscar
        </button>
      </div>

      <br />

      {/* ======================================================
          FICHA DEL PACIENTE
      ====================================================== */}

      <div className="card">
        <h2>Ficha del Paciente</h2>

        <hr />
        {!paciente && (
          <p
            style={{
              color: "#666",
              marginTop: "20px",
              fontSize: "18px",
            }}
          >
            Busque un paciente para comenzar.
          </p>
        )}
        {/* ======================================================
    DATOS GENERALES
====================================================== */}
        {tabActiva === "identificacion" && (
          <DatosGenerales paciente={paciente} />
        )}

        {tabActiva === "demografica" && <Demografica paciente={paciente} />}

        {tabActiva === "institucional" && <Institucional paciente={paciente} />}
        {/* ======================================================
    RESIDENCIA
====================================================== */}

        {/* ======================================================
    FACTORES DE RIESGO
====================================================== */}

        {tabActiva === "riesgo" && <FactoresRiesgo paciente={paciente} />}

        {/* ======================================================
              LABORATORIOS
          ====================================================== */}

        {tabActiva === "laboratorio" && <Laboratorios paciente={paciente} />}

        {/* ======================================================
              TARV
          ====================================================== */}

        {tabActiva === "clasificacion" && <Tarv paciente={paciente} />}
        {/* ======================================================
              EPIFICHA
          ====================================================== */}

        {tabActiva === "clasificacion" && (
          <EstadoEpificha
            paciente={paciente}
            codigoEpificha={codigoEpificha}
            setCodigoEpificha={setCodigoEpificha}
            guardarCodigo={guardarCodigo}
            generarPDF={generarPDF}
          />
        )}

        {/* <InformacionCompleta paciente={paciente} /> */}
      </div>
      {/* ======================================================
          HISTORIAL PACIENTES
      ====================================================== */}

      <div className="card">
        <h2>Historial Pacientes</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "10px" }}>NHC</th>

              <th style={{ border: "1px solid #ccc", padding: "10px" }}>
                Código Epificha
              </th>
              <th style={{ border: "1px solid #ccc", padding: "10px" }}>
                Acción
              </th>
            </tr>
          </thead>

          <tbody>
            {historial.map((item, index) => (
              <tr key={index}>
                <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                  {item.nhc}
                </td>

                <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                  {item.codigo_epificha}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                  <button onClick={() => cargarPacienteHistorial(item.nhc)}>
                    Abrir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
