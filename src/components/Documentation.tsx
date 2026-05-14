/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ReactMarkdown from 'react-markdown';
import { PROJECT_DOC } from '../constants';
import { FileText, Download, Share2, Printer } from 'lucide-react';

export default function Documentation() {
  return (
    <div className="flex flex-col gap-8 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
      {/* Header Info */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded">
            <FileText size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Project Technical Specification</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Document ID:</span>
              <span className="font-mono text-[10px] font-bold text-blue-600">SPEC-2024-NET-09</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:bg-slate-50 border border-slate-200 rounded transition-colors">
            <Printer size={14} /> Print
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 rounded transition-colors shadow-sm">
            <Download size={14} /> Export PDF
          </button>
        </div>
      </div>

      {/* Styled Markdown Content */}
      <div className="prose prose-slate max-w-none 
        prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-900 
        prose-h1:text-3xl prose-h1:mb-8
        prose-h2:text-xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-slate-100
        prose-h3:text-lg prose-h3:mt-6 prose-h3:text-slate-700
        prose-p:text-slate-600 prose-p:leading-relaxed
        prose-li:text-slate-600
        prose-code:bg-slate-50 prose-code:text-blue-600 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
        prose-pre:bg-slate-900 prose-pre:text-emerald-400 prose-pre:border prose-pre:border-slate-800 prose-pre:p-4 prose-pre:rounded-lg prose-pre:font-mono prose-pre:text-[11px]
      ">
        <ReactMarkdown>{PROJECT_DOC}</ReactMarkdown>
      </div>

      {/* Footer / Meta */}
      <div className="mt-12 py-8 border-t border-slate-100 flex flex-col gap-4">
        <div className="flex flex-wrap gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <span>CLASSIFICATION: TECHNICAL/INTERNAL</span>
          <span>•</span>
          <span>DATE: MAY 14, 2026</span>
          <span>•</span>
          <span>AUTHORED BY: NETWORKING TEAM B</span>
        </div>
        <p className="text-[10px] text-slate-400 max-w-2xl leading-relaxed italic">
          Confidential Property of Engineering Dept. © 2026 Network Simulation Lab. 
          This document and the associated simulation logic are intended for educational and internal system modeling purposes.
        </p>
      </div>
    </div>
  );
}
