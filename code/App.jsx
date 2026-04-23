import React, { useState } from 'react';
import { Scale, Shield, FileText, CheckCircle, Clock, Lock, ArrowRight, PenTool } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [signed, setSigned] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f9fb] text-slate-800 font-sans p-8">
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-16">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg">
            <Scale className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Ether<span className="text-indigo-600">Law</span></h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Smart Legal Agreements</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100 text-indigo-700">
            <Shield size={16} />
            <span className="text-sm font-bold">EVM Secured</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-12 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[100px] flex items-center justify-center">
              <FileText className="text-indigo-200" size={48} />
            </div>
            
            <h2 className="text-3xl font-black text-slate-900 mb-8">Software Service Agreement</h2>
            <div className="space-y-6 text-slate-600 leading-relaxed max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
              <p className="font-bold text-slate-900">1. SCOPE OF WORK</p>
              <p>The Service Provider agrees to deliver the Vitarn-HQ Project Factory modules as specified in the technical documentation. This agreement is immutable and stored on-chain.</p>
              
              <p className="font-bold text-slate-900">2. PAYMENT TERMS</p>
              <p>Payment shall be triggered automatically via smart contract escrow upon successful deployment and verification of the repository.</p>
              
              <p className="font-bold text-slate-900">3. INTELLECTUAL PROPERTY</p>
              <p>All source code and documentation generated under this contract remain the sole property of Vitarn-HQ, as verified by the cryptographic signature attached to this block.</p>
              
              <p className="font-bold text-slate-900">4. DISPUTE RESOLUTION</p>
              <p>Any disputes shall be resolved through decentralized arbitration protocols integrated within the EtherLaw network.</p>
            </div>

            <div className="mt-12 flex justify-between items-center">
              <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                <Clock size={16} /> Valid for 365 Days
              </div>
              <button 
                onClick={() => setSigned(true)}
                disabled={signed}
                className={`px-10 py-4 rounded-2xl font-bold text-sm flex items-center gap-3 transition-all ${
                  signed ? 'bg-emerald-500 text-white shadow-emerald-500/20' : 'bg-slate-900 text-white hover:bg-indigo-600 shadow-xl shadow-slate-900/10'
                }`}
              >
                {signed ? <><CheckCircle size={18} /> AGREEMENT SIGNED</> : <><PenTool size={18} /> SIGN CONTRACT</>}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {signed && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 flex items-center justify-between"
              >
                <div className="flex items-center gap-4 text-emerald-700">
                  <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                    <Lock size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase tracking-tight">Contract Hash Generated</p>
                    <p className="text-[10px] font-mono">0x74a...8f9e2d11c05a6</p>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-xs font-bold text-emerald-800 hover:underline">
                  View on Explorer <ArrowRight size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Contract Status</h3>
            <div className="space-y-6">
              {[
                { label: 'Template', value: 'SaaS Agreement v2.1', icon: <FileText size={18} /> },
                { label: 'Network', value: 'Ethereum Mainnet', icon: <Shield size={18} /> },
                { label: 'Gas Cost', value: '0.0024 ETH', icon: <Zap size={18} /> },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-3 text-slate-500">
                    {item.icon} <span className="text-[10px] font-bold uppercase">{item.label}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-indigo-600 p-8 rounded-[32px] text-white flex flex-col gap-6 shadow-xl shadow-indigo-600/20">
            <h3 className="text-sm font-bold uppercase tracking-widest">Why EtherLaw?</h3>
            <p className="text-xs text-indigo-100 leading-relaxed">
              Traditional contracts are slow, expensive, and easy to lose. EtherLaw makes legal agreements executable, immutable, and instantly verifiable.
            </p>
            <div className="pt-4 border-t border-indigo-500">
              <p className="text-[10px] font-bold text-indigo-200 uppercase mb-2 tracking-widest">Parties Involved</p>
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-indigo-600 bg-indigo-400"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Zap({ size }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>; }

export default App;
