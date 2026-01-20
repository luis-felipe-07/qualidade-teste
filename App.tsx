
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import InspectionForm from './components/InspectionForm';
import InspectionList from './components/InspectionList';
import Insights from './components/Insights';
import { InspectionRecord } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('new');
  const [records, setRecords] = useState<InspectionRecord[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('plywood_qc_records');
    if (saved) {
      setRecords(JSON.parse(saved));
    }
  }, []);

  const handleSave = (newRecord: InspectionRecord) => {
    const updated = [newRecord, ...records];
    setRecords(updated);
    localStorage.setItem('plywood_qc_records', JSON.stringify(updated));
    setActiveTab('history');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'new':
        return <InspectionForm onSave={handleSave} />;
      case 'history':
        return (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Histórico de Inspeções</h2>
            <InspectionList records={records} />
          </div>
        );
      case 'insights':
        return <Insights records={records} />;
      default:
        return <InspectionForm onSave={handleSave} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
