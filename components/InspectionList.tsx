
import React from 'react';
import { InspectionRecord, InspectionStatus } from '../types';

interface InspectionListProps {
  records: InspectionRecord[];
}

const InspectionList: React.FC<InspectionListProps> = ({ records }) => {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <i className="fas fa-box-open text-6xl mb-4 opacity-20"></i>
        <p className="text-lg font-medium">Nenhum registro encontrado</p>
        <p className="text-sm">As novas inspeções aparecerão aqui.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {records.map((record) => (
        <div key={record.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-4">
          <div className="w-full sm:w-32 h-24 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
            <img src={record.imageUrl} alt="Defeito" className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-slate-800">Lote: {record.batchId}</h3>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                  record.status === InspectionStatus.APROVADO ? 'bg-green-100 text-green-700' :
                  record.status === InspectionStatus.REPROVADO ? 'bg-red-100 text-red-700' :
                  'bg-amber-100 text-amber-700'
                }`}>
                  {record.status}
                </span>
              </div>
              <div className="flex gap-3 text-xs text-slate-500 mb-2">
                <span><i className="fas fa-tree mr-1"></i> {record.woodType}</span>
                <span><i className="fas fa-ruler-combined mr-1"></i> {record.thickness}mm</span>
                <span><i className="fas fa-user mr-1"></i> {record.inspector}</span>
              </div>
              {record.defects.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {record.defects.map(d => (
                    <span key={d} className="bg-slate-50 border border-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded-md">
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="mt-2 text-[10px] text-slate-400 italic">
              {new Date(record.timestamp).toLocaleString('pt-BR')}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InspectionList;
