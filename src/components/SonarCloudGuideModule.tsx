import React, { useState } from 'react';
import { BookOpen, FileCode, CheckCircle, Clipboard, HelpCircle, Layers, Award, ShieldAlert, MonitorPlay, FileText } from 'lucide-react';
import { motion } from 'motion/react';

export default function SonarCloudGuideModule() {
  const [copiedTextId, setCopiedTextId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTextId(id);
    setTimeout(() => setCopiedTextId(null), 3000);
  };

  const codeConfig = `# sonar-project.properties
# Archivo de configuración requerido en la raíz de su proyecto de Ingeniería

# Datos clave del proyecto en SonarCloud (Generados al crear el proyecto)
sonar.projectKey=mi-organizacion_sistema-hospitalario-equipo1
sonar.organization=mi-organizacion-educativa
sonar.projectName=Sistema de Gestion Hospitalaria y Calidad - Equipo 1

# Rutas de código fuente y exclusiones
sonar.sources=src
sonar.tests=src/tests
sonar.exclusions=node_modules/**, dist/**, **/*.test.ts, vite.config.ts

# Codificación y Lenguaje
sonar.sourceEncoding=UTF-8
sonar.language=ts

# Reporte de Cobertura de Pruebas Unitarias (Opcional pero recomendado para Calidad)
# sonar.javascript.lcov.reportPaths=coverage/lcov.info
`;

  const githubActionConfig = `# .github/workflows/sonarcloud.yml
# Automatización de Análisis Estático por cada Commit / Pull Request en GitHub

name: Analisis Estatico con SonarCloud

on:
  push:
    branches: [ main, master, develop ]
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  sonarcloud:
    name: Escaneo de Codigo
    runs-on: ubuntu-latest
    steps:
      - name: Descargar Codigo del Repositorio
        uses: actions/checkout@v4
        with:
          fetch-depth: 0 # Clon completo para mejorar el analisis de lineas autoras

      - name: Escanear con SonarCloud
        uses: sonarSource/sonarcloud-github-action@master
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
`;

  return (
    <div id="sonarcloud-guide-module" className="space-y-8">
      {/* Title */}
      <div className="pb-4 border-b border-gray-100">
        <span className="bg-emerald-105 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
          Guía Académica y Documental
        </span>
        <h2 className="text-2xl font-bold text-gray-950 mt-1.5">
          Tutorial Práctico: Integración de SonarCloud y Defensa del Proyecto
        </h2>
        <p className="text-sm text-gray-500">
          Siga estos pasos estructurados para conectar su repositorio real a SonarCloud, configurar flujos automatizados de IC/CD y preparar una sustentación de nivel profesional.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - index & steps */}
        <div className="lg:col-span-2 space-y-6">
          {/* STEP 1 */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm space-y-4">
            <h3 className="text-md font-bold text-gray-950 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-mono text-xs flex items-center justify-center">1</span>
              <span>Crear Cuenta y Configurar SonarCloud</span>
            </h3>
            <div className="text-sm text-gray-650 space-y-2 pl-8 leading-relaxed">
              <p>
                SonarCloud es la plataforma SaaS gratuita para proyectos de código abierto de SonarSource. Permite escaneo estático automatizado directamente en la nube.
              </p>
              <ul className="list-disc list-inside space-y-2 mt-2">
                <li>Vayan a <a href="https://sonarcloud.io" target="_blank" rel="noopener noreferrer" className="text-emerald-650 hover:underline font-semibold">https://sonarcloud.io</a> e inicien sesión seleccionando su cuenta de <b>GitHub</b>.</li>
                <li>Hagan clic en el botón <b>"+"</b> en la esquina superior derecha y elijan <b>"Analyze new project"</b>.</li>
                <li>Seleccionen su repositorio de GitHub que contiene el código de este Sistema Hospitalario.</li>
                <li>Elijan el método de escaneo <b>"With GitHub Actions"</b> (Recomendado) o escaneo automático inteligente.</li>
              </ul>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm space-y-4">
            <h3 className="text-md font-bold text-gray-950 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-mono text-xs flex items-center justify-center">2</span>
              <span>Crear archivo de propiedades: sonar-project.properties</span>
            </h3>
            <div className="text-sm text-gray-650 space-y-3 pl-8 leading-relaxed">
              <p>
                La herramienta local de SonarQube o el SonarScanner de GitHub lee un archivo de texto plano en la raíz de su repositorio para saber qué carpetas incluir, el nombre del proyecto y las exclusiones.
              </p>

              {/* Code display properties */}
              <div className="relative border border-gray-150 rounded-lg overflow-hidden bg-slate-900 text-slate-100">
                <div className="flex justify-between items-center py-2 px-4 bg-slate-950 text-xs border-b border-slate-900">
                  <span className="font-mono text-gray-400">sonar-project.properties</span>
                  <button
                    onClick={() => handleCopy('props', codeConfig)}
                    className="flex items-center gap-1.5 hover:text-emerald-450 text-gray-400 transition-colors"
                  >
                    <Clipboard className="w-3.5 h-3.5" />
                    <span>{copiedTextId === 'props' ? '¡Copiado!' : 'Copiar archivo'}</span>
                  </button>
                </div>
                <pre className="p-4 font-mono text-xs overflow-x-auto leading-relaxed max-h-[220px]">
                  <code>{codeConfig}</code>
                </pre>
              </div>

              <p className="text-xs text-gray-450 italic mt-1.5">
                * Nota: Deben sustituir <code className="bg-gray-100 px-1 py-0.5 rounded text-gray-700">sonar.projectKey</code> y <code className="bg-gray-100 px-1 py-0.5 rounded text-gray-700">sonar.organization</code> con los tokens específicos provistos en el asistente de inicio de SonarCloud.
              </p>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm space-y-4">
            <h3 className="text-md font-bold text-gray-950 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-mono text-xs flex items-center justify-center">3</span>
              <span>Configurar Pipeline Automatizado (GitHub Actions)</span>
            </h3>
            <div className="text-sm text-gray-650 space-y-3 pl-8 leading-relaxed">
              <p>
                Para garantizar la integración continua, se puede programar a GitHub para que invoque a SonarCloud por cada commit automáticamente:
              </p>
              <ol className="list-decimal list-inside space-y-2 font-medium text-xs text-gray-500">
                <li>Creen la ruta de carpetas <code className="bg-gray-100 px-1 py-0.5 rounded text-gray-705">.github/workflows/</code> en la raíz del proyecto.</li>
                <li>Creen un archivo llamado <code className="bg-gray-100 px-1 py-0.5 rounded text-gray-705">sonarcloud.yml</code> dentro de esa carpeta.</li>
                <li>Peguen el siguiente contenido e incorporen el token <code className="bg-gray-100 px-1  py-0.5 rounded text-emerald-800 font-bold">SONAR_TOKEN</code> en la configuración "Secretos de repositorio" de GitHub.</li>
              </ol>

              {/* Code display actions */}
              <div className="relative border border-gray-150 rounded-lg overflow-hidden bg-slate-900 text-slate-100">
                <div className="flex justify-between items-center py-2 px-4 bg-slate-950 text-xs border-b border-slate-900">
                  <span className="font-mono text-gray-400">.github/workflows/sonarcloud.yml</span>
                  <button
                    onClick={() => handleCopy('github', githubActionConfig)}
                    className="flex items-center gap-1.5 hover:text-emerald-450 text-gray-400 transition-colors"
                  >
                    <Clipboard className="w-3.5 h-3.5" />
                    <span>{copiedTextId === 'github' ? '¡Copiado!' : 'Copiar archivo'}</span>
                  </button>
                </div>
                <pre className="p-4 font-mono text-xs overflow-x-auto leading-relaxed max-h-[220px]">
                  <code>{githubActionConfig}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Deliverables checklist & Video outline */}
        <div className="lg:col-span-1 space-y-6">
          {/* Structure PDF checklist */}
          <div className="bg-[#fcfdfd] rounded-xl border border-emerald-150 p-5 shadow-inner space-y-4">
            <h4 className="text-sm font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-emerald-100 pb-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              <span>Fórmula del PDF Final</span>
            </h4>
            <p className="text-xs text-gray-500 leading-normal">
              Asegúrense de incluir las siguientes secciones clave en su reporte para alinearse con la rúbrica del profesor:
            </p>

            <ul className="space-y-4 text-xs font-semibold text-gray-700">
              <li className="flex items-start gap-2">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-600" />
                <div className="space-y-0.5">
                  <span className="block text-gray-900">Portada Oficial del Equipo 1</span>
                  <span className="text-[10px] text-gray-450 font-normal">Nombres completos, Carnet, Fecha y Hora del análisis.</span>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-600" />
                <div className="space-y-0.5">
                  <span className="block text-gray-900">Resumen de Arquitectura</span>
                  <span className="text-[10px] text-gray-450 font-normal">Expliquen el uso de React + TypeScript + LocalStorage del CRUD.</span>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-600" />
                <div className="space-y-0.5">
                  <span className="block text-gray-900">Captura del Dashboard de SonarQube</span>
                  <span className="text-[10px] text-gray-450 font-normal">Muestren las estadísticas iniciales (Quality Gate Fallido y Deuda Técnica).</span>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-600" />
                <div className="space-y-0.5">
                  <span className="block text-gray-900">Tabla Antes vs Después</span>
                  <span className="text-[10px] text-gray-450 font-normal">Documentación del mantenimiento llevado a cabo (pueden copiar tal cual las explicaciones y códigos del Laboratorio).</span>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-600" />
                <div className="space-y-0.5">
                  <span className="block text-gray-900">Resultados Finales</span>
                  <span className="text-[10px] text-gray-450 font-normal font-mono">Calificación General: A. Deuda técnica eliminada.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Defense Video outline */}
          <div className="bg-[#f5f3ff] rounded-xl border border-indigo-150 p-5 shadow-sm space-y-4 text-xs">
            <h4 className="text-sm font-extrabold text-indigo-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-indigo-100 pb-2">
              <MonitorPlay className="w-5 h-5 text-indigo-600" />
              <span>Guión sugerido para el Video (45 min)</span>
            </h4>

            <div className="space-y-3 font-medium text-slate-700 leading-normal">
              <div>
                <b className="text-indigo-900 text-xs block">Minutos 0 - 10: Introducción</b>
                <span>Presentación del equipo, alcance del Sistema de Hospital y arquitectura. Demostración de las pantallas funcionales CRUD de pacientes, citas y expedientes.</span>
              </div>

              <div>
                <b className="text-indigo-900 text-xs block">Minutos 10 - 20: Análisis Estático Inicial</b>
                <span>Muestren el Dashboard de SonarQube indicando Bugs, Vulnerabilidades y Code Smells hallados originalmente. Expliquen el concepto de Deuda Técnica.</span>
              </div>

              <div>
                <b className="text-indigo-900 text-xs block">Minutos 20 - 35: Demostración de Refactorización</b>
                <span>Expliquen cómo se solucionó la Inyección SQL (paramatrización), el loop lógico en citas y se simplificó la complejidad ciclomática de urgencias. Muestren el laboratorio antes/después.</span>
              </div>

              <div>
                <b className="text-indigo-900 text-xs block">Minutos 35 - 45: Conclusiones y Preguntas</b>
                <span>Reflexionen sobre cómo el mantenimiento sistemático ahorra costos corporativos. Muestren el Quality Gate de SonarCloud final en Aprobado (Passed).</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
