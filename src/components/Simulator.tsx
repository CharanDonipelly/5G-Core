/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Settings2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

interface Packet {
  id: string;
  sn: number;
  status: 'sent' | 'path-a' | 'path-b' | 'received' | 'lost' | 'duplicate';
  path?: 'A' | 'B';
  createdAt: number;
}

export default function Simulator() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [packets, setPackets] = useState<Packet[]>([]);
  const [lossA, setLossA] = useState(20);
  const [lossB, setLossB] = useState(20);
  const [stats, setStats] = useState({
    sent: 0,
    received: 0,
    lostCount: 0,
    duplicates: 0
  });
  const [receivedSNs, setReceivedSNs] = useState<Set<number>>(new Set());
  const snRef = useRef(1);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        generatePacket();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const generatePacket = () => {
    const sn = snRef.current++;
    const packetA: Packet = {
      id: `p-${sn}-A`,
      sn,
      status: 'path-a',
      path: 'A',
      createdAt: Date.now()
    };
    const packetB: Packet = {
      id: `p-${sn}-B`,
      sn,
      status: 'path-b',
      path: 'B',
      createdAt: Date.now()
    };

    setPackets(prev => [...prev, packetA, packetB]);
    setStats(prev => ({ ...prev, sent: prev.sent + 1 }));

    // Simulate Path Logic after Delay
    setTimeout(() => handlePathOutcome(packetA, lossA), 1500);
    setTimeout(() => handlePathOutcome(packetB, lossB), 1500);
  };

  const handlePathOutcome = (packet: Packet, lossProb: number) => {
    const isLost = Math.random() * 100 < lossProb;

    setPackets(prev => prev.map(p => {
      if (p.id === packet.id) {
        return { ...p, status: isLost ? 'lost' : 'received' };
      }
      return p;
    }));

    if (!isLost) {
      setReceivedSNs(prev => {
        const newSet = new Set(prev);
        if (newSet.has(packet.sn)) {
          // Already received this SN, mark as duplicate in stats
          setStats(s => ({ ...s, duplicates: s.duplicates + 1 }));
          // Actually, we don't increment received count for duplicates
        } else {
          newSet.add(packet.sn);
          setStats(s => ({ ...s, received: s.received + 1 }));
        }
        return newSet;
      });
    }

    // Cleanup packet after it finishes animation
    setTimeout(() => {
      setPackets(prev => prev.filter(p => p.id !== packet.id));
    }, 2000);
  };

  useEffect(() => {
    // Check if both copies of an SN were lost
    // This is hard to do with current architecture, let's simplify:
    // Loss count = total_sent - received_count
    setStats(prev => ({
      ...prev,
      lostCount: prev.sent - Array.from(receivedSNs).length
    }));
  }, [receivedSNs, stats.sent]);

  const reset = () => {
    setPackets([]);
    setStats({ sent: 0, received: 0, lostCount: 0, duplicates: 0 });
    setReceivedSNs(new Set());
    snRef.current = 1;
    setIsPlaying(false);
  };

  const successRate = stats.sent > 0 ? (stats.received / stats.sent) * 100 : 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Settings Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Path A Loss ({lossA}%)</label>
            <input 
              type="range" min="0" max="100" value={lossA} 
              onChange={(e) => setLossA(Number(e.target.value))}
              className="accent-blue-600 cursor-pointer"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Path B Loss ({lossB}%)</label>
            <input 
              type="range" min="0" max="100" value={lossB} 
              onChange={(e) => setLossB(Number(e.target.value))}
              className="accent-indigo-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-2 px-4 py-2 rounded font-bold text-xs uppercase tracking-wider transition-colors ${
              isPlaying ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20 hover:bg-amber-500/20' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200'
            }`}
          >
            {isPlaying ? <><Pause size={14} /> Stop</> : <><Play size={14} /> Start Sim</>}
          </button>
          <button 
            onClick={reset}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition-colors"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Main Simulation View */}
      <div className="relative h-[400px] bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        {/* Network Layout Lines */}
        <div className="absolute inset-0 flex flex-col justify-between py-12 px-12 pointer-events-none">
          {/* TX Node */}
          <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10">
            <div className="w-16 h-16 bg-blue-600 rounded flex items-center justify-center shadow-lg text-white">
              <Zap size={32} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">TX PDCP</span>
          </div>

          {/* Paths */}
          <div className="h-0.5 bg-slate-100 w-full absolute top-[30%] left-24 right-24" />
          <div className="h-0.5 bg-slate-100 w-full absolute top-[70%] left-24 right-24" />
          
          <div className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-6 text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Path A (Primary)</div>
          <div className="absolute left-1/2 top-[70%] -translate-x-1/2 translate-y-2 text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Path B (Duplicate)</div>

          {/* RX Node */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10">
            <div className="w-16 h-16 bg-emerald-500 rounded flex items-center justify-center shadow-lg text-white">
              <ShieldCheck size={32} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">RX PDCP</span>
          </div>
        </div>

        {/* Moving Packets */}
        <AnimatePresence>
          {packets.map((packet) => (
            <motion.div
              key={packet.id}
              initial={{ x: 60, y: '50%', opacity: 0, scale: 0.5 }}
              animate={{ 
                x: packet.status === 'received' || packet.status === 'lost' ? 'calc(100% - 100px)' : '100px',
                y: packet.path === 'A' ? '30%' : '70%',
                opacity: 1,
                scale: 1,
              }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ 
                duration: 1.5,
                ease: "easeInOut",
                y: { duration: 0.3 }
              }}
              className="absolute left-0 -translate-y-1/2 z-20"
            >
              <div className={`
                flex flex-col items-center justify-center w-12 h-12 rounded-xl border-2 shadow-sm
                ${packet.status === 'lost' ? 'bg-red-50 border-red-200 text-red-500' : 
                  packet.status === 'received' ? 'bg-green-50 border-green-200 text-green-500' :
                  'bg-white border-blue-200 text-blue-600'}
              `}>
                {packet.status === 'lost' ? <ShieldAlert size={16} /> : <span className="text-[10px] font-bold font-mono">SN {packet.sn}</span>}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard 
          label="Success Rate" 
          value={`${successRate.toFixed(1)}%`} 
          sub={`${stats.received} pkts`}
          icon={<Activity className="text-emerald-500" />}
          color="emerald"
        />
        <StatCard 
          label="Total Loss" 
          value={stats.lostCount.toString()} 
          sub={`${((stats.sent > 0 ? stats.lostCount / stats.sent : 0) * 100).toFixed(1)}%`}
          icon={<ShieldAlert className="text-rose-500" />}
          color="rose"
        />
        <StatCard 
          label="Duplicates" 
          value={stats.duplicates.toString()} 
          sub="Filtered at RX"
          icon={<Settings2 className="text-amber-500" />}
          color="amber"
        />
        <StatCard 
          label="Packets Sent" 
          value={stats.sent.toString()} 
          sub="Dual paths active"
          icon={<Zap className="text-blue-500" />}
          color="blue"
        />
      </div>

      {/* Quick Legend */}
      <div className="flex gap-6 text-[11px] font-medium text-gray-400 uppercase tracking-wider justify-center border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Duplication Active</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500" /> Successful Delivery</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500" /> Path Failure</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500" /> RX Deduplication</div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, icon, color }: { label: string, value: string, sub: string, icon: React.ReactNode, color: string }) {
  const colorMap: Record<string, string> = {
    emerald: 'text-emerald-500',
    rose: 'text-rose-500',
    amber: 'text-amber-500',
    blue: 'text-blue-600'
  };

  return (
    <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        {icon}
      </div>
      <div className={`text-2xl font-bold font-mono tracking-tight text-slate-900`}>{value}</div>
      <div className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">{sub}</div>
    </div>
  );
}
