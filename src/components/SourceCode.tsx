/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CPP_SOURCE } from '../constants/cppSource';
import { Copy, Terminal, Check } from 'lucide-react';

export default function SourceCode() {
  const [activeFile, setActiveFile] = useState<keyof typeof CPP_SOURCE>('main');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CPP_SOURCE[activeFile]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const fileInfo = {
    packet: { name: 'packet.h', label: 'Header' },
    tx: { name: 'pdcp_tx.cpp', label: 'Transmitter' },
    rx: { name: 'pdcp_rx.cpp', label: 'Receiver' },
    main: { name: 'main.cpp', label: 'Simulation Loop' }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-800 text-emerald-400 rounded">
            <Terminal size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">C++ Implementation</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Source Code v1.0.4</p>
          </div>
        </div>

        <button 
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-100 border border-slate-200 rounded transition-all"
        >
          {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>

      <div className="bg-slate-900 rounded-xl overflow-hidden shadow-xl border border-slate-800 flex flex-col">
        {/* Tab Header */}
        <div className="flex items-center bg-slate-800/50 border-b border-slate-800 px-2 pt-2">
          {(Object.keys(CPP_SOURCE) as (keyof typeof CPP_SOURCE)[]).map((key) => (
            <button
              key={key}
              onClick={() => setActiveFile(key)}
              className={`
                px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-t-lg
                ${activeFile === key 
                  ? 'bg-slate-900 text-emerald-400 border-t border-x border-slate-700' 
                  : 'text-slate-500 hover:text-slate-300'
                }
              `}
            >
              {fileInfo[key].name}
            </button>
          ))}
        </div>

        {/* Code Content */}
        <div className="p-6 overflow-x-auto min-h-[400px]">
          <pre className="text-[12px] font-mono leading-relaxed text-slate-300">
            <code>{CPP_SOURCE[activeFile].trim()}</code>
          </pre>
        </div>

        {/* Footer info */}
        <div className="bg-slate-900/50 p-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Standard: C++17</span>
            <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Dependencies: STL</span>
          </div>
          <div className="text-[9px] font-bold text-emerald-500/50 uppercase tracking-widest">
            {fileInfo[activeFile].label}
          </div>
        </div>
      </div>
    </div>
  );
}
