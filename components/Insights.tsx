
import React from 'react';
import { InspectionRecord, InspectionStatus } from '../types';

interface InsightsProps {
  records: InspectionRecord[];
}

const Insights: React.FC<InsightsProps> = ({ records }) => {
  const total = records.length;
  const aprovados = records.filter(r => r.status === InspectionStatus.APROVADO).length;
  const reprovados = records.filter(r => r.status === InspectionStatus.REPROVADO).length;
  const retrabalho = records.filter(r => r.status === InspectionStatus.RETRABALHO).length;
  
  const taxaAprovacao = total > 0 ? Math.round((aprovados / total) * 100) : 0;

  // Contagem de defeitos por tipo
  const defectCounts: Record<string, number> = {};
  records.forEach(r => {
    r.defects.forEach(d => {
      defectCounts[d] = (defectCounts[d] || 0) + 1;
    });
  });

  const sortedDefects = Object.entries(defectCounts).sort((a, b) => b[1] - a[1]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <i className="fas fa-chart-line text-[120px]"></i>
        </div>
        
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <i className="fas fa-poll"></i>
          Resumo de Qualidade
        </h2>
        <p className="text-slate-300 text-sm mb-6 max-w-md">
          Dados consolidados baseados nas inspeções realizadas neste dispositivo.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Total</span>
            <span className="text-2xl font-bold">{total}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <span className="text-[10px] uppercase font-bold text-green-400 block mb-1">Aprovados</span>
            <span className="text-2xl font-bold text-green-400">{aprovados}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <span className="text-[10px] uppercase font-bold text-red-400 block mb-1">Reprovados</span>
            <span className="text-2xl font-bold text-red-400">{reprovados}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <span className="text-[10px] uppercase font-bold text-amber-400 block mb-1">Eficiência</span>
            <span className="text-2xl font-bold">{taxaAprovacao}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gráfico de Defeitos (Simulado por barras CSS) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <i className="fas fa-bug text-amber-500"></i>
            Ocorrências de Defeitos
          </h3>
          {sortedDefects.length > 0 ? (
            <div className="space-y-4">
              {sortedDefects.map(([name, count]) => (
                <div key={name}>
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>{name}</span>
                    <span>{count}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-amber-500 h-full rounded-full" 
                      style={{ width: `${(count / total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 italic">Nenhum defeito registrado ainda.</p>
          )}
        </div>

        {/* Status de Produção */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <i className="fas fa-tasks text-blue-500"></i>
            Status da Produção
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Aprovação Direta</span>
              <span className="text-sm font-bold text-green-600">{aprovados} unid.</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Necessita Retrabalho</span>
              <span className="text-sm font-bold text-amber-600">{retrabalho} unid.</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Perda Total (Sucata)</span>
              <span className="text-sm font-bold text-red-600">{reprovados} unid.</span>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <div className="bg-blue-50 text-blue-700 p-3 rounded-xl text-[10px] font-medium leading-relaxed">
                <i className="fas fa-info-circle mr-1"></i>
                Estes dados são processados localmente e não são enviados para serviços externos de nuvem ou IA.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
