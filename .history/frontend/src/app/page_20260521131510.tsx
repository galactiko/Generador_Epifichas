"use client";

// ======================================================
// IMPORTACIONES
// ======================================================

import Tabs from "./components/Tabs";
import Dashboard from "./components/Dashboard";
import HistorialPacientes from "./components/HistorialPacientes";
import FichaPaciente from "./components/FichaPaciente";
import EstadoEpificha from "./components/EstadoEpificha";
import {
  FaUser,
  FaHospital,
  FaGlobe,
  FaExclamationTriangle,
  FaFlask,
  FaFileMedical,
  FaHistory,
} from "react-icons/fa";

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
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);
  // ======================================================
  // FUNCIÓN BUSCAR PACIENTE
  // ======================================================

  const buscarPaciente = async () => {
    try {
      // Consumimos el endpoint del backend Django
      setLoading(true);
      const response = await fetch(
        `http://127.0.0.1:8000/buscar-paciente/?nhc=${nhc}`,
      );

      // Convertimos respuesta a JSON
      const data = await response.json();

      // Guardamos resultado en estado React
      setResultado(data);
      setTabActiva("identificacion");
      setLoading(false);
    } catch (error) {
      setLoading(false);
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
    <div className={darkMode ? "app-layout dark" : "app-layout"}>
      {/* ======================================================
        SIDEBAR
    ====================================================== */}

      <div className="sidebar">
        <div className="sidebar-title">Secciones</div>

        <div className="sidebar-menu">
          <button
            className={
              tabActiva === "identificacion"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("identificacion")}
          >
            <FaUser />
            <span>Identificación</span>
          </button>

          <button
            className={
              tabActiva === "institucional"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("institucional")}
          >
            <FaHospital />
            <span>Institucional</span>
          </button>

          <button
            className={
              tabActiva === "demografica"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("demografica")}
          >
            <FaGlobe />
            <span>Demografía</span>
          </button>

          <button
            className={
              tabActiva === "riesgo"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("riesgo")}
          >
            <FaExclamationTriangle />
            <span>Riesgo</span>
          </button>

          <button
            className={
              tabActiva === "laboratorio"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("laboratorio")}
          >
            <FaFlask />
            <span>Laboratorio</span>
          </button>

          <button
            className={
              tabActiva === "clasificacion"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("clasificacion")}
          >
            <FaFileMedical />
            <span>Clasificación</span>
          </button>

          <hr
            style={{
              margin: "12px 0",
              border: "none",
              borderTop: "1px solid #d1d5db",
            }}
          />

          <button
            className={
              tabActiva === "historial"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("historial")}
          >
            <FaHistory />
            <span>Historial</span>
          </button>
        </div>
      </div>

      {/* ======================================================
        MAIN CONTENT
    ====================================================== */}

      <div className="main-content">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "25px",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "28px",
                color: "#312e81",
              }}
            >
              <button
                className="button"
                onClick={() => setDarkMode(!darkMode)}
                style={{
                  marginTop: "14px",
                  width: "100%",
                }}
              >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button>
              EPIFICHAS VIH
            </h1>
          </div>

          <div className="search-container">
            <input
              className="input search-input"
              type="text"
              placeholder="Buscar NHC"
              value={nhc}
              onChange={(e) => setNhc(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  buscarPaciente();
                }
              }}
            />

            <button
              className="button"
              onClick={buscarPaciente}
              disabled={loading}
            >
              {loading ? "Buscando..." : "Buscar"}
            </button>
          </div>
        </div>

        {/* ======================================================
    FICHA PACIENTE
====================================================== */}

        {tabActiva !== "historial" && (
          <FichaPaciente
            paciente={paciente}
            tabActiva={tabActiva}
            codigoEpificha={codigoEpificha}
            setCodigoEpificha={setCodigoEpificha}
            guardarCodigo={guardarCodigo}
            generarPDF={generarPDF}
          />
        )}

        {/* ======================================================
    HISTORIAL
====================================================== */}

        {tabActiva === "historial" && (
          <HistorialPacientes
            historial={historial}
            cargarPacienteHistorial={cargarPacienteHistorial}
          />
        )}
        {/* ======================================================
          HISTORIAL
      ====================================================== */}
      </div>

      {/* ======================================================
        RIGHT PANEL
    ====================================================== */}

      <div className="right-panel">
        <div className="right-panel">
          <div className="card">
            <h3
              style={{
                marginTop: 0,
                color: "#4338ca",
              }}
            ></h3>

            <EstadoEpificha
              paciente={paciente}
              codigoEpificha={codigoEpificha}
              setCodigoEpificha={setCodigoEpificha}
              guardarCodigo={guardarCodigo}
              generarPDF={generarPDF}
            />
          </div>

          <Dashboard dashboard={dashboard} />
        </div>
      </div>
    </div>
  );
}
