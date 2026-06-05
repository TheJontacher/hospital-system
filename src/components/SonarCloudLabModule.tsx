import React, { useState } from 'react';
import { SonarFinding } from '../types';
import { AlertTriangle, Shield, Bug, HeartPulse, Code, CheckCircle2, ChevronRight, Play, RefreshCw, Layers, Award, Terminal, FileCode, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SonarCloudLabModuleProps {
  findings: SonarFinding[];
  onRefactorFinding: (id: string) => void;
  onResetFindings: () => void;
}

export default function SonarCloudLabModule({
  findings,
  onRefactorFinding,
  onResetFindings
}: SonarCloudLabModuleProps) {
  const [activeFindingId, setActiveFindingId] = useState<string>(findings[0]?.id || '');
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const activeFinding = findings.find(f => f.id === activeFindingId);

  // Computed metrics based on fixed challenges
  const totalBugs = findings.filter(f => f.type === 'Bug' && !f.refactored).length;
  const totalVulnerabilities = findings.filter(f => f.type === 'Vulnerability' && !f.refactored).length;
  const totalCodeSmells = findings.filter(f => f.type === 'Code Smell' && !f.refactored).length;
  const refactoredCount = findings.filter(f => f.refactored).length;

  // Rating letters
  const getRating = (count: number) => {
    if (count === 0) return { letter: 'A', color: 'bg-emerald-500 text-white border-emerald-600' };
    if (count === 1) return { letter: 'C', color: 'bg-amber-500 text-white border-amber-600' };
    return { letter: 'E', color: 'bg-red-500 text-white border-red-600' };
  };

  const reliabilityRating = getRating(totalBugs);
  const securityRating = getRating(totalVulnerabilities);
  const maintainabilityRating = getRating(totalCodeSmells);

  // Technical Debt Calculation
  const getRemainingDebt = () => {
    let debtMins = 0;
    if (!findings.find(f => f.id === 'sonar-1')?.refactored) debtMins += 90; // Inyección SQL: 1.5h
    if (!findings.find(f => f.id === 'sonar-2')?.refactored) debtMins += 45; // loop infinito: 45m
    if (!findings.find(f => f.id === 'sonar-3')?.refactored) debtMins += 30; // Complejidad: 30m

    if (debtMins === 0) return '0 mins';
    const hours = Math.floor(debtMins / 60);
    const mins = debtMins % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
  };

  const handlesRefactorClick = (findingId: string) => {
    setLoadingId(findingId);
    // Simulate scanner analysis processing time delay
    setTimeout(() => {
      onRefactorFinding(findingId);
      setLoadingId(null);
    }, 1500);
  };

  // Quality gate state
  const isFailed = refactoredCount < findings.length;

  return (
    <div id="sonarcloud-lab-module" className="space-y-8">
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
            Simulador de Calidad
          </span>
          <h2 className="text-2xl font-bold text-gray-950 tracking-tight mt-1.5 flex items-center gap-1.5">
            Laboratorio Interactivo de Refactorización SonarCloud
          </h2>
          <p className="text-sm text-gray-500">
            Pruebe el impacto de corregir malas prácticas de desarrollo y observe cómo evoluciona el Quality Gate y la Deuda Técnica.
          </p>
        </div>
        
        {refactoredCount > 0 && (
          <button
            onClick={onResetFindings}
            className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-indigo-650 px-3 py-2 border border-gray-200 rounded-lg hover:border-indigo-200 bg-white shadow-xs transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Restaurar Código Original (BETA)</span>
          </button>
        )}
      </div>

      {/* Real-time Dashboard Simulation */}
      <div className="bg-[#f0f4f9] border border-gray-200 rounded-xl p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg border border-gray-150 shadow-xs">
              <Layers className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-gray-900 tracking-tight flex items-center gap-1.5">
                <span>SonarCloud Cloud-Analysis</span>
                <span className="text-xs font-mono font-medium text-gray-500 px-1.5 py-0.5 bg-white border border-gray-200 rounded">
                  v10.5-HospitalSvc
                </span>
              </h3>
              <p className="text-xs text-gray-500 font-medium">Analizando código de: <span className="font-mono text-gray-700">/src/HospitalManagementSystem/*</span></p>
            </div>
          </div>

          {/* Quality Gate Status Box */}
          <div className="flex items-center gap-3 bg-white px-5 py-3.5 rounded-xl border border-gray-150 shadow-xs self-start md:self-auto shrink-0">
            <span className="text-xs text-gray-400 font-extrabold uppercase tracking-widest block">Quality Gate:</span>
            {isFailed ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm bg-red-100 text-red-700 font-black border border-red-200 animate-pulse">
                ✕ CON FALLO (FAILED)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm bg-emerald-100 text-emerald-800 font-black border border-emerald-200">
                ✓ APROBADO (PASSED)
              </span>
            )}
          </div>
        </div>

        {/* Dynamic Metric Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Reliability/Bugs */}
          <div className="bg-white rounded-xl border border-gray-150 p-4 space-y-2 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Confiabilidad</span>
              <Bug className="w-4 h-4 text-orange-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-950">{totalBugs}</div>
              <div className="text-xs font-semibold text-gray-500 mt-0.5">Bugs lógicos</div>
            </div>
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
              <span className="text-gray-400">Rating:</span>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full text-xs font-black font-mono border ${reliabilityRating.color}`}>
                {reliabilityRating.letter}
              </span>
            </div>
          </div>

          {/* Security/Vulnerabilities */}
          <div className="bg-white rounded-xl border border-gray-150 p-4 space-y-2 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Seguridad</span>
              <Shield className="w-4 h-4 text-red-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-950">{totalVulnerabilities}</div>
              <div className="text-xs font-semibold text-gray-500 mt-0.5">Vulnerabilidades</div>
            </div>
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
              <span className="text-gray-400">Rating:</span>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full text-xs font-black font-mono border ${securityRating.color}`}>
                {securityRating.letter}
              </span>
            </div>
          </div>

          {/* Maintainability/Code Smells */}
          <div className="bg-white rounded-xl border border-gray-150 p-4 space-y-2 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Mantenibilidad</span>
              <Code className="w-4 h-4 text-indigo-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-950">{totalCodeSmells}</div>
              <div className="text-xs font-semibold text-gray-500 mt-0.5">Code Smells</div>
            </div>
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
              <span className="text-gray-400">Rating:</span>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full text-xs font-black font-mono border ${maintainabilityRating.color}`}>
                {maintainabilityRating.letter}
              </span>
            </div>
          </div>

          {/* Technical Debt */}
          <div className="bg-white rounded-xl border border-gray-150 p-4 space-y-2 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Deuda Técnica</span>
              <HeartPulse className="w-4 h-4 text-rose-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-rose-650">{getRemainingDebt()}</div>
              <div className="text-xs font-semibold text-gray-500 mt-0.5">Esfuerzo de remediación</div>
            </div>
            <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
              <span>Remediado:</span>
              <span className="font-semibold text-slate-700">{refactoredCount} / 3</span>
            </div>
          </div>

          {/* Duplicate block % */}
          <div className="bg-white rounded-xl border border-gray-150 p-4 space-y-2 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Duplicaciones</span>
              <Layers className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-950">0.0%</div>
              <div className="text-xs font-semibold text-gray-500 mt-0.5">Líneas idénticas</div>
            </div>
            <div className="pt-2 border-t border-gray-100 text-[11px] text-emerald-600 font-bold flex items-center gap-1 justify-end">
              <span>Rating A</span>
            </div>
          </div>

          {/* Coverage percent */}
          <div className="bg-white rounded-xl border border-gray-150 p-4 space-y-2 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Cobertura</span>
              <Award className="w-4 h-4 text-emerald-555" />
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-700">87.5%</div>
              <div className="text-xs font-semibold text-gray-500 mt-0.5">Pruebas unitarias</div>
            </div>
            <div className="pt-2 border-t border-gray-100 text-[11px] text-emerald-600 font-bold flex items-center gap-1 justify-end">
              <span>Aceptado ({'>'}80%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sandbox Interactive Playground */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Findings selector */}
        <div className="lg:col-span-1 space-y-3">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider px-1">
            Hallazgos Pendientes de Mantenimiento
          </h4>

          {findings.map((f) => {
            const isActive = f.id === activeFindingId;
            const typeBadges = {
              Bug: { bg: 'bg-orange-55 text-orange-700 border-orange-200', text: 'Bug' },
              Vulnerability: { bg: 'bg-red-50 text-red-700 border-red-200', text: 'Vulnerabilidad' },
              'Code Smell': { bg: 'bg-indigo-50 text-indigo-700 border-indigo-200', text: 'Code Smell' }
            };

            const severityBadges = {
              Bloqueante: 'bg-rose-100 text-rose-800 font-bold',
              Crítica: 'bg-orange-100 text-orange-850 font-bold',
              Mayor: 'bg-amber-100 text-amber-800 font-medium',
              Menor: 'bg-gray-100 text-gray-700 font-normal'
            };

            return (
              <button
                key={f.id}
                onClick={() => setActiveFindingId(f.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-start gap-3 ${
                  isActive
                    ? 'bg-gradient-to-r from-slate-900 to-slate-850 text-white border-transparent shadow-md scale-[1.02]'
                    : f.refactored
                    ? 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-gray-100'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 shadow-xs'
                }`}
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {f.refactored ? (
                      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-150">
                        <Check className="w-3 h-3" /> SOLUCIONADO
                      </span>
                    ) : (
                      <>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] border ${typeBadges[f.type].bg}`}>
                          {typeBadges[f.type].text}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${severityBadges[f.severity]}`}>
                          {f.severity}
                        </span>
                      </>
                    )}
                  </div>

                  <h5 className="font-bold text-sm tracking-tight truncate leading-snug">
                    {f.title}
                  </h5>

                  <p className="text-xs line-clamp-2 opacity-80 leading-relaxed font-normal">
                    {f.description}
                  </p>
                </div>
                <ChevronRight className={`w-4 h-4 self-center flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-300'}`} />
              </button>
            );
          })}
        </div>

        {/* Right Side: Finding Details & Code Comparison */}
        <div className="lg:col-span-2">
          {activeFinding ? (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden h-full flex flex-col justify-between">
              {/* Header Details */}
              <div className="p-5 border-b border-gray-100 bg-gray-50 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-xs text-indigo-650 font-bold uppercase tracking-wide">Analizando Archivo</span>
                    <h4 className="text-sm font-semibold font-mono text-gray-700 flex items-center gap-1.5">
                      <FileCode className="w-4 h-4 text-gray-400" />
                      {activeFinding.file}
                    </h4>
                  </div>

                  <span className="text-xs font-mono font-medium text-slate-500 bg-white border border-gray-200 px-2.0 py-1 rounded">
                    Reducción: <b>{activeFinding.debtReduction}</b>
                  </span>
                </div>

                <div className="text-sm text-gray-650 leading-relaxed bg-white border border-gray-150 rounded-lg p-3">
                  <span className="font-bold text-gray-800">Descripción:</span> {activeFinding.description}
                </div>
              </div>

              {/* Code comparison viewer */}
              <div className="p-5 flex-1 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Before container */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-red-650 flex items-center gap-1 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Antes (Vulnerable / Con Falla)</span>
                      </span>
                    </div>

                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-xs overflow-x-auto h-[260px] border border-slate-950 shadow-inner">
                      <code>{activeFinding.beforeCode}</code>
                    </pre>
                  </div>

                  {/* After container */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Después (Código Refactorizado)</span>
                      </span>
                    </div>

                    <pre className={`p-4 rounded-lg font-mono text-xs overflow-x-auto h-[260px] border shadow-inner transition-colors duration-500 ${
                      activeFinding.refactored 
                        ? 'bg-[#0f1d14] text-emerald-200 border-emerald-900' 
                        : 'bg-slate-900/60 text-slate-400 border-gray-200/50 grayscale-[40%]'
                    }`}>
                      <code>{activeFinding.afterCode}</code>
                    </pre>
                  </div>
                </div>

                {/* Explanation text */}
                <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 flex gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-indigo-950">Explicación Técnica del Mantenimiento:</h5>
                    <p className="text-xs leading-relaxed font-medium">
                      {activeFinding.explanation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Remediate Button panel */}
              <div className="p-5 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                <div className="text-xs text-gray-400 font-mono">
                  {activeFinding.refactored ? '✓ Estado saludable coincidente con Quality Gate A' : '⚠ Remediación pendiente'}
                </div>

                <div className="flex gap-2">
                  {!activeFinding.refactored ? (
                    <button
                      id="action-refactor-btn"
                      onClick={() => handlesRefactorClick(activeFinding.id)}
                      disabled={loadingId !== null}
                      className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-all shadow-sm active:scale-95"
                    >
                      {loadingId === activeFinding.id ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Re-escaneando...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Realizar Refactorización</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 font-bold text-xs px-3 py-2 rounded-lg border border-emerald-250 shadow-xs">
                      <CheckCircle2 className="w-4 h-4" />
                      Remediado con éxito (-{activeFinding.debtReduction})
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 text-center py-24 text-gray-400 font-medium h-full flex flex-col justify-center items-center">
              <FileCode className="w-12 h-12 text-gray-250 mb-3 animate-bounce" />
              <p>Seleccione un hallazgo del panel izquierdo para analizar</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
