
import React, { useState } from 'react';
import { InspectionRecord, WoodType, DefectType, InspectionStatus } from '../types';

interface InspectionFormProps {
  onSave: (record: InspectionRecord) => void;
}

const InspectionForm: React.FC<InspectionFormProps> = ({ onSave }) => {
  const [formData, setFormData] = useState<Partial<InspectionRecord>>({
    batchId: '',
    inspector: '',
    woodType: WoodType.PINUS,
    thickness: 15,
    dimensions: '2440x1220',
    defects: [],
    status: InspectionStatus.APROVADO,
    notes: ''
  });

  const toggleDefect = (defect: DefectType) => {
    const current = formData.defects || [];
    if (current.includes(defect)) {
      setFormData({ ...formData, defects: current.filter(d => d !== defect) });
    } else {
      setFormData({ ...formData, defects: [...current, defect] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.batchId || !formData.inspector) {
      alert('Por favor, preencha o Lote e o Inspetor.');
      return;
    }

    const newRecord: InspectionRecord = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      batchId: formData.batchId!,
      inspector: formData.inspector!,
      woodType: formData.woodType as WoodType,
      thickness: Number(formData.thickness),
      dimensions: formData.dimensions!,
      defects: formData.defects as DefectType[],
      status: formData.status as InspectionStatus,
      notes: formData.notes || '',
      imageUrl: 'https://picsum.photos/seed/' + Math.random() + '/400/300'
    };

    onSave(newRecord);
    alert('Inspeção salva com sucesso!');
    setFormData({
      batchId: '',
      inspector: '',
      woodType: WoodType.PINUS,
      thickness: 15,
      dimensions: '2440x1220',
      defects: [],
      status: InspectionStatus.APROVADO,
      notes: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
          <i className="fas fa-clipboard-check text-amber-600"></i>
          Dados Gerais
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">ID do Lote</label>
            <input
              type="text"
              value={formData.batchId}
              onChange={(e) => setFormData({...formData, batchId: e.target.value})}
              placeholder="Ex: B2024-001"
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">Nome do Inspetor</label>
            <input
              type="text"
              value={formData.inspector}
              onChange={(e) => setFormData({...formData, inspector: e.target.value})}
              placeholder="Nome completo"
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">Tipo de Madeira</label>
            <select
              value={formData.woodType}
              onChange={(e) => setFormData({...formData, woodType: e.target.value as WoodType})}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
            >
              {Object.values(WoodType).map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">Espessura (mm)</label>
            <input
              type="number"
              step="0.5"
              value={formData.thickness}
              onChange={(e) => setFormData({...formData, thickness: Number(e.target.value)})}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
          <i className="fas fa-exclamation-triangle text-amber-600"></i>
          Defeitos Observados
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.values(DefectType).map(defect => (
            <button
              key={defect}
              type="button"
              onClick={() => toggleDefect(defect)}
              className={`text-left px-4 py-3 rounded-xl border-2 transition-all flex items-center justify-between ${
                formData.defects?.includes(defect)
                  ? 'bg-amber-50 border-amber-500 text-amber-900'
                  : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
              }`}
            >
              <span className="text-sm font-medium">{defect}</span>
              {formData.defects?.includes(defect) && <i className="fas fa-check-circle"></i>}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
          <i className="fas fa-traffic-light text-amber-600"></i>
          Decisão Final
        </h2>
        <div className="flex gap-3 mb-6">
          {Object.values(InspectionStatus).map(status => (
            <button
              key={status}
              type="button"
              onClick={() => setFormData({...formData, status})}
              className={`flex-1 py-3 px-2 rounded-xl border-2 text-center text-xs font-bold transition-all ${
                formData.status === status
                  ? status === InspectionStatus.APROVADO ? 'bg-green-100 border-green-500 text-green-700' :
                    status === InspectionStatus.REPROVADO ? 'bg-red-100 border-red-500 text-red-700' :
                    'bg-amber-100 border-amber-500 text-amber-700'
                  : 'bg-white border-slate-100 text-slate-400'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1">Observações Adicionais</label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
            rows={3}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
            placeholder="Detalhes sobre os defeitos ou condições..."
          ></textarea>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-slate-800 transition-all active:scale-[0.98] mb-8"
      >
        <i className="fas fa-save mr-2"></i>
        Finalizar Inspeção
      </button>
    </form>
  );
};

export default InspectionForm;
