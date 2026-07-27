import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import { KnowledgeBaseView, SourceView } from './components/TrainingView';
import PersonaView from './components/PersonaView';
import AnalyticsView from './components/AnalyticsView';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('knowledge-base');

  useEffect(() => {
    // Session စစ်ဆေးခြင်း
    const token = localStorage.getItem('token');
    if (token) setIsAuthenticated(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  // Active ဖြစ်နေတဲ့ Sidebar tab အပေါ်မူတည်ပြီး Display ခွဲပြခြင်း
  const renderContent = () => {
    switch (activeTab) {
      case 'knowledge-base': return <KnowledgeBaseView />;
      case 'source': return <SourceView />;
      case 'persona': return <PersonaView />;
      case 'analytics': return <AnalyticsView />;
      default: return <KnowledgeBaseView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      {/* Left Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />

      {/* Right Display Area */}
      <div className="flex-1 overflow-y-auto p-8">
        <header className="mb-8 flex justify-between items-center border-b pb-4 border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">ThuKhaMein Admin Dashboard</h1>
            <p className="text-sm text-slate-500">School Assistant AI မိုဂျူးများကို ဤနေရာတွင် စီမံပါ</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-slate-600 font-medium">AI Status: Online</span>
          </div>
        </header>

        <main>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}