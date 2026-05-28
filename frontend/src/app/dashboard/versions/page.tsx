"use client";

import React from "react";

const versions = [
  {
    version: "1.1",
    date: "21 de Abril, 2026",
    status: "Actual",
    description: "Esta versión introduce mejoras críticas en la lógica de priorización y la experiencia de usuario.",
    features: [
      {
        category: "Lógica Clínica",
        items: [
          "Nueva fórmula de priorización basada en estabilidad clínica (CV < 200 y CD4 > 350).",
          "Detección automática de pacientes con tiempo de TAR menor a 1 año.",
          "Filtro inteligente de pacientes con interrupciones de tratamiento recientes.",
          "Las consultas históricas ahora se referencian a la fecha de la muestra analizada, no a la fecha actual."
        ]
      },
      {
        category: "Interfaz y UX",
        items: [
          "Barra de navegación lateral fija para un acceso constante a las herramientas.",
          "Pantalla de contenido con desplazamiento independiente para mejor visualización de tablas largas.",
          "Módulo de 'Control de Versiones' para transparencia en los cambios del sistema.",
          "Actualización de créditos y visibilidad de versión en el menú lateral."
        ]
      },
      {
        category: "Reportes y Auditoría",
        items: [
          "Limpieza de campos de auditoría en la tabla principal y exportación a Excel para mayor privacidad.",
          "Optimización de los registros de auditoría interna (logs)."
        ]
      }
    ]
  },
  {
    version: "1.0",
    date: "Marzo, 2026",
    status: "Finalizada",
    description: "Versión inicial del sistema de priorización de muestras CD4.",
    features: [
      {
        category: "Funcionalidades Base",
        items: [
          "Conexión segura con la base de datos legacy del laboratorio.",
          "Dashboard principal con listado de muestras procesadas.",
          "Filtros de búsqueda por NHC, Código de Solicitud y Código de Muestra.",
          "Sistema de autenticación robusto basado en JWT."
        ]
      },
      {
        category: "Administración",
        items: [
          "Módulo de gestión de usuarios (Staff/Normal).",
          "Sistema de logs para rastrear inicios de sesión y descargas de reportes.",
          "Exportación de datos a formato Excel profesional."
        ]
      },
      {
        category: "Diseño",
        items: [
          "Soporte completo para Modo Oscuro (Dark Mode).",
          "Arquitectura responsiva adaptada a diferentes resoluciones."
        ]
      }
    ]
  }
];

export default function VersionPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Control de Versiones</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Historial detallado de cambios y funcionalidades de la plataforma.</p>
        </div>
        <div className="flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-900/30 px-4 py-2 rounded-full border border-indigo-100 dark:border-indigo-800">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
          <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">Versión Actual: v1.1</span>
        </div>
      </div>

      <div className="space-y-12">
        {versions.map((ver, idx) => (
          <div key={ver.version} className="relative pl-8 md:pl-0">
            {/* Timeline Line */}
            {idx !== versions.length - 1 && (
              <div className="absolute left-3 md:left-1/2 top-10 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 -translate-x-1/2 hidden md:block"></div>
            )}
            
            <div className={`flex flex-col md:flex-row items-start ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              {/* Version Card */}
              <div className="w-full md:w-[45%] bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">v{ver.version}</span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${ver.status === 'Actual' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'}`}>
                      {ver.status}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">{ver.date}</span>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 mb-6 font-medium leading-relaxed">
                  {ver.description}
                </p>

                <div className="space-y-6">
                  {ver.features.map(cat => (
                    <div key={cat.category}>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3 flex items-center">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></span>
                        {cat.category}
                      </h4>
                      <ul className="space-y-2">
                        {cat.items.map((item, i) => (
                          <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                            <svg className="w-4 h-4 text-indigo-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Center Dot */}
              <div className="absolute left-0 md:left-1/2 top-8 w-6 h-6 bg-indigo-600 border-4 border-white dark:border-gray-900 rounded-full -translate-x-1/2 z-10 hidden md:block"></div>
              
              {/* Empty Space for the other side on desktop */}
              <div className="hidden md:block w-[45%]"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-8 text-center border-t border-gray-100 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400">
        <p>© 2026 Clínica Familiar Luis Ángel García. Todos los derechos reservados.</p>
        <p className="mt-1">Sistema de Priorización CD4 - Versión 1.1</p>
      </div>
    </div>
  );
}
