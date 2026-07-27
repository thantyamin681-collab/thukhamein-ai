import React, { useState } from 'react';
import { BookOpen, UserCog, BarChart2, ChevronDown, ChevronRight, Bot, LogOut } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, onLogout }) {
  const [trainingOpen, setTrainingOpen] = useState(true);

  return (
    <div className="w-64 bg-slate-900 text-slate-200 h-screen p-4 flex flex-col justify-between border-r border-slate-800">
      <div>
        {/* Header: Logo & AI Name */}
        <div className="flex items-center gap-3 px-2 py-4 mb-6 border-b border-slate-800">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Bot size={28} />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-wide">ThuKhaMein</h1>
            <p className="text-xs text-blue-400">School Assistant AI</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1">
          {/* Training Dropdown */}
          <div>
            <button 
              onClick={() => setTrainingOpen(!trainingOpen)}
              className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-800 transition"
            >
              <div className="flex items-center gap-3">
                <BookOpen size={20} className="text-blue-400" />
                <span className="font-medium">Training</span>
              </div>
              {trainingOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>

            {trainingOpen && (
              <div className="ml-8 mt-1 space-y-1 border-l-2 border-slate-800 pl-3">
                <button 
                  onClick={() => setActiveTab('knowledge-base')}
                  className={`w-full text-left p-2 rounded text-sm transition ${activeTab === 'knowledge-base' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  Knowledge Base
                </button>
                <button 
                  onClick={() => setActiveTab('source')}
                  className={`w-full text-left p-2 rounded text-sm transition ${activeTab === 'source' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  Source
                </button>
              </div>
            )}
          </div>

          {/* Persona Function */}
          <button 
            onClick={() => setActiveTab('persona')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'persona' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}
          >
            <UserCog size={20} className="text-purple-400" />
            <span className="font-medium">Persona Function</span>
          </button>

          {/* DataAnalyst */}
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'analytics' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}
          >
            <BarChart2 size={20} className="text-emerald-400" />
            <span className="font-medium">DataAnalyst</span>
          </button>
        </nav>
      </div>

      {/* Logout Option */}
      <button 
        onClick={onLogout}
        className="flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:bg-red-900/30 hover:text-red-400 transition"
      >
        <LogOut size={20} />
        <span className="font-medium">Logout</span>
      </button>
    </div>
  );
}