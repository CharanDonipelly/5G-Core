/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  Activity, 
  Layers, 
  Info, 
  Terminal,
  ExternalLink,
  Github,
  ChevronRight,
  Code
} from 'lucide-react';
import Documentation from './components/Documentation';
import Simulator from './components/Simulator';
import SourceCode from './components/SourceCode';

type Tab = 'doc' | 'sim' | 'code';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('doc');

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden lg:flex w-72 bg-[#1e293b] text-white flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white shadow-lg">
              <Layers size={24} />
            </div>
            <div>
              <h1 className="font-bold text-white tracking-tight leading-tight">PDCP Pro</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Simulator & Spec</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-2 px-2">Navigation</div>
          <NavItem 
            isActive={activeTab === 'doc'} 
            onClick={() => setActiveTab('doc')}
            icon={<FileText size={18} />}
            label="Project Documentation"
          />
          <NavItem 
            isActive={activeTab === 'sim'} 
            onClick={() => setActiveTab('sim')}
            icon={<Activity size={18} />}
            label="Live Simulator"
          />
          <NavItem 
            isActive={activeTab === 'code'} 
            onClick={() => setActiveTab('code')}
            icon={<Code size={18} />}
            label="C++ Source Code"
          />
          
          <div className="mt-8 px-4 py-2 border-t border-slate-700 pt-6">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-4">Internal Links</span>
            <div className="flex flex-col gap-4">
              <ExternalLinkItem label="C++ Source Code" />
              <ExternalLinkItem label="Testing Labs" />
              <ExternalLinkItem label="Deployment KPI" />
            </div>
          </div>
        </nav>

        <div className="p-6 border-t border-slate-700 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center font-bold text-xs uppercase">
            C++
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-white leading-none">Technical Stack</span>
            <span className="text-[10px] text-slate-400 font-medium">C++17 / STL</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <Layers className="text-blue-600" size={24} />
            <span className="font-bold text-gray-900">PDCP Pro</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('doc')}
              className={`p-2 transition-colors ${activeTab === 'doc' ? 'text-blue-600 bg-blue-50' : 'text-gray-400'}`}
            >
              <FileText size={20} />
            </button>
            <button 
              onClick={() => setActiveTab('sim')}
              className={`p-2 transition-colors ${activeTab === 'sim' ? 'text-blue-600 bg-blue-50' : 'text-gray-400'}`}
            >
              <Activity size={20} />
            </button>
            <button 
              onClick={() => setActiveTab('code')}
              className={`p-2 transition-colors ${activeTab === 'code' ? 'text-blue-600 bg-blue-50' : 'text-gray-400'}`}
            >
              <Code size={20} />
            </button>
          </div>
        </header>

        {/* Content Container */}
        <div className="flex-1 overflow-y-auto px-6 py-8 lg:px-12 lg:py-12">
          <div className="max-w-4xl mx-auto">
            {activeTab === 'doc' && <Documentation />}
            {activeTab === 'sim' && <Simulator />}
            {activeTab === 'code' && <SourceCode />}
          </div>
        </div>

        {/* Console-like Status Bar */}
        <footer className="bg-gray-900 text-gray-400 px-6 py-2 flex items-center justify-between text-[10px] font-mono border-t border-gray-800">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>SYSTEM: ONLINE</span>
            </div>
            <span>MODE: {activeTab === 'doc' ? 'DOC_READ' : 'SIM_LIVE'}</span>
            <span>ENV: C++17_STDLIB_EMULATOR</span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span>PACKET_DENSITY: LOW</span>
            <span>UPLINK: ACTIVE</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

function NavItem({ isActive, onClick, icon, label }: { isActive: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`
        flex items-center gap-3 px-4 py-3 rounded font-medium text-sm transition-all
        ${isActive 
          ? 'bg-white/10 text-white' 
          : 'text-slate-400 hover:text-white hover:bg-white/5'
        }
      `}
    >
      <span className={isActive ? 'text-blue-400' : 'text-slate-500'}>{icon}</span>
      {label}
    </button>
  );
}

function ExternalLinkItem({ label }: { label: string }) {
  return (
    <a href="#" className="flex items-center justify-between text-[11px] font-bold text-slate-500 hover:text-blue-400 group transition-colors">
      {label}
      <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </a>
  );
}

