
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'new', label: 'Nova Inspeção', icon: 'fa-plus' },
    { id: 'history', label: 'Histórico', icon: 'fa-history' },
    { id: 'insights', label: 'Estatísticas', icon: 'fa-chart-bar' },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Drawer Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] md:hidden transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer / Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-72 bg-slate-900 text-white p-6 shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:flex md:flex-col md:w-64 md:z-auto
        ${isMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-600 rounded-lg">
              <i className="fas fa-layer-group text-xl"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight">PlywoodQC Pro</h1>
          </div>
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="md:hidden text-slate-400 hover:text-white p-2"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-amber-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} w-5 text-center`}></i>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-800 text-xs text-slate-500">
          Setor: Qualidade Final<br/>
          Versão 1.2.0 &copy; 2024
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Header - Mobile Style */}
        <header className="md:hidden bg-slate-900 text-white p-4 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2 -ml-2 text-slate-300 hover:text-white active:scale-90 transition-transform"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
            <div className="flex items-center gap-2">
              <i className="fas fa-layer-group text-amber-500"></i>
              <h1 className="font-bold">PlywoodQC Pro</h1>
            </div>
          </div>
          <div className="text-xs bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
            <span className="text-slate-400 mr-1">Lote:</span>
            <span className="text-amber-400 font-mono font-bold">#249A</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          {children}
        </main>
      </div>

      {/* Bottom Bar - Mobile Only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 px-4 py-2 flex justify-around items-center z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabChange(item.id)}
            className={`flex flex-col items-center gap-1 p-2 min-w-[70px] transition-all relative ${
              activeTab === item.id ? 'text-amber-600 scale-110' : 'text-slate-400'
            }`}
          >
            <i className={`fas ${item.icon} text-lg`}></i>
            <span className="text-[9px] font-bold uppercase tracking-wider">{item.label.split(' ')[0]}</span>
            {activeTab === item.id && (
              <span className="absolute -top-1 w-1 h-1 bg-amber-600 rounded-full"></span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
