import { useState } from 'react';
import {
  Plus,
  Trash2,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Wallet,
  Sparkles,
  Loader2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { analizarFinanzas } from './services/financeService';
import type {
  AnalisisFinancieroRequest,
  AnalisisFinancieroResponse,
  TransaccionInput,
} from './types/finance';

const CHART_COLORS = [
  '#10b981',
  '#3b82f6',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#f97316',
  '#64748b',
];

export default function App() {
  const [ingresoMensual, setIngresoMensual] = useState<number>(1500);
  const [nivelEndeudamiento, setNivelEndeudamiento] = useState<number>(20);
  const [frecuenciaAhorro, setFrecuenciaAhorro] =
    useState<AnalisisFinancieroRequest['frecuencia_ahorro']>('Mensual');

  const [transacciones, setTransacciones] = useState<TransaccionInput[]>([
    { id: '1', descripcion: 'Supermercado mensual', monto: 320 },
    { id: '2', descripcion: 'Arriendo departamento', monto: 500 },
    { id: '3', descripcion: 'Suscripción Netflix y cine', monto: 45 },
    { id: '4', descripcion: 'Combustible y transporte', monto: 90 },
  ]);

  const [nuevaDesc, setNuevaDesc] = useState('');
  const [nuevoMonto, setNuevoMonto] = useState('');
  const [resultado, setResultado] = useState<AnalisisFinancieroResponse | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const agregarTransaccion = (e: React.FormEvent) => {
    e.preventDefault();
    const montoNum = Number(nuevoMonto);
    if (!nuevaDesc.trim() || isNaN(montoNum) || montoNum <= 0) return;

    setTransacciones((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        descripcion: nuevaDesc.trim(),
        monto: montoNum,
      },
    ]);
    setNuevaDesc('');
    setNuevoMonto('');
  };

  const eliminarTransaccion = (id?: string) => {
    if (!id) return;
    setTransacciones((prev) => prev.filter((t) => t.id !== id));
  };

  const ejecutarAnalisis = async () => {
    if (ingresoMensual <= 0) {
      setError('El ingreso mensual debe ser mayor a 0.');
      return;
    }
    if (transacciones.length === 0) {
      setError('Agrega al menos una transacción para analizar.');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const data = await analizarFinanzas({
        ingreso_mensual: ingresoMensual,
        nivel_endeudamiento: nivelEndeudamiento,
        frecuencia_ahorro: frecuenciaAhorro,
        transacciones,
      });
      setResultado(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error al procesar el análisis.'
      );
    } finally {
      setLoading(false);
    }
  };

  const badgePerfil = (perfil: AnalisisFinancieroResponse['perfil_financiero']) => {
    if (perfil === 'Saludable') {
      return {
        clase: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        icono: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
      };
    }
    if (perfil === 'En observación') {
      return {
        clase: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
        icono: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      };
    }
    return {
      clase: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
      icono: <AlertTriangle className="w-5 h-5 text-rose-400" />,
    };
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
              <Wallet className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Finance AI</h1>
              <p className="text-xs text-slate-400">
                Diagnóstico inteligente de salud financiera
              </p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            MVP · Modo Mock Activo
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Columna Izquierda: Formulario y Transacciones */}
        <section className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-semibold text-white">
              1. Parámetros Financieros
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Ingreso Mensual ($)
                </label>
                <input
                  type="number"
                  min={0}
                  value={ingresoMensual}
                  onChange={(e) => setIngresoMensual(Number(e.target.value))}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Nivel de Endeudamiento (%): {nivelEndeudamiento}%
                </label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={nivelEndeudamiento}
                  onChange={(e) =>
                    setNivelEndeudamiento(Number(e.target.value))
                  }
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Frecuencia de Ahorro
                </label>
                <select
                  value={frecuenciaAhorro}
                  onChange={(e) =>
                    setFrecuenciaAhorro(
                      e.target
                        .value as AnalisisFinancieroRequest['frecuencia_ahorro']
                    )
                  }
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Nunca">Nunca</option>
                  <option value="Ocasional">Ocasional</option>
                  <option value="Mensual">Mensual</option>
                </select>
              </div>
            </div>
          </div>

          {/* Lista de Transacciones */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-semibold text-white">
              2. Transacciones del Mes ({transacciones.length})
            </h2>

            <form onSubmit={agregarTransaccion} className="flex gap-2">
              <input
                type="text"
                placeholder="Ej. Supermercado, Luz, Uber..."
                value={nuevaDesc}
                onChange={(e) => setNuevaDesc(e.target.value)}
                className="flex-1 rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
              <input
                type="number"
                placeholder="Monto"
                min={1}
                value={nuevoMonto}
                onChange={(e) => setNuevoMonto(e.target.value)}
                className="w-28 rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition"
                title="Agregar transacción"
              >
                <Plus className="w-5 h-5" />
              </button>
            </form>

            <ul className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {transacciones.map((t) => (
                <li
                  key={t.id}
                  className="flex items-center justify-between bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2.5 text-sm"
                >
                  <span className="text-slate-200 truncate pr-2">
                    {t.descripcion}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-emerald-400">
                      ${t.monto.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => eliminarTransaccion(t.id)}
                      className="text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {error && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={ejecutarAnalisis}
              disabled={loading}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analizando finanzas...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analizar Salud Financiera
                </>
              )}
            </button>
          </div>
        </section>

        {/* Columna Derecha: Dashboard de Resultados */}
        <section className="lg:col-span-7">
          {!resultado ? (
            <div className="h-full min-h-[420px] bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center p-8">
              <TrendingUp className="w-12 h-12 text-slate-600 mb-3" />
              <h3 className="text-base font-medium text-slate-300">
                Listo para diagnosticar tus finanzas
              </h3>
              <p className="text-sm text-slate-500 max-w-md mt-1">
                Ajusta tus parámetros, agrega tus movimientos del mes y haz clic
                en <strong>Analizar Salud Financiera</strong> para ver la
                clasificación automática y recomendaciones.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Tarjetas de KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <p className="text-xs text-slate-400 mb-2">
                    Perfil Financiero
                  </p>
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm font-semibold ${
                      badgePerfil(resultado.perfil_financiero).clase
                    }`}
                  >
                    {badgePerfil(resultado.perfil_financiero).icono}
                    {resultado.perfil_financiero}
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Confianza del modelo:{' '}
                    {(resultado.probabilidad * 100).toFixed(0)}%
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <p className="text-xs text-slate-400 mb-1">Gastos Totales</p>
                  <p className="text-2xl font-bold text-white font-mono">
                    ${resultado.total_gastos.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    De ${ingresoMensual.toLocaleString()} ingresados
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <p className="text-xs text-slate-400 mb-1">Balance Mensual</p>
                  <p
                    className={`text-2xl font-bold font-mono ${
                      resultado.balance_mensual >= 0
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}
                  >
                    ${resultado.balance_mensual.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    Flujo disponible estimado
                  </p>
                </div>
              </div>

              {/* Gráfico + Recomendaciones */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-white mb-4">
                    Distribución por Categoría
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={resultado.resumen_gastos}
                          dataKey="total"
                          nameKey="categoria"
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={3}
                        >
                          {resultado.resumen_gastos.map((entry, idx) => (
                            <Cell
                              key={entry.categoria}
                              fill={CHART_COLORS[idx % CHART_COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value) => `$${Number(value).toLocaleString()}`}
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            borderColor: '#1e293b',
                            borderRadius: '0.75rem',
                            color: '#f8fafc',
                          }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-4">
                      Recomendaciones Personalizadas
                    </h3>
                    <ul className="space-y-3">
                      {resultado.recomendaciones.map((rec, i) => (
                        <li
                          key={i}
                          className="text-sm text-slate-300 bg-slate-950/90 border border-slate-800 rounded-xl p-3.5 leading-relaxed"
                        >
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tabla de Transacciones Clasificadas */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-white mb-3">
                  Clasificación Automática de Movimientos
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-800 text-xs text-slate-400">
                        <th className="pb-2.5 font-medium">Descripción</th>
                        <th className="pb-2.5 font-medium">Categoría IA</th>
                        <th className="pb-2.5 font-medium text-right">Monto</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {resultado.transacciones_clasificadas.map((item, idx) => (
                        <tr key={item.id ?? idx}>
                          <td className="py-2.5 text-slate-200">
                            {item.descripcion}
                          </td>
                          <td className="py-2.5">
                            <span className="px-2.5 py-1 rounded-md text-xs bg-slate-800 text-slate-300">
                              {item.categoria}
                            </span>
                          </td>
                          <td className="py-2.5 text-right font-mono text-slate-200">
                            ${item.monto.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
