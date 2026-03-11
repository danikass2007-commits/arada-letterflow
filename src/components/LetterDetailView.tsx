import React, { useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  History, 
  Paperclip, 
  ChevronRight, 
  X, 
  User as UserIcon,
  ShieldCheck,
  Download,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Letter, User, Role, LetterStatus } from '../types';
import { mockUsers } from '../data/mock';
import { toast } from 'sonner';

interface LetterDetailViewProps {
  letter: Letter;
  onClose: () => void;
}

export const LetterDetailView: React.FC<LetterDetailViewProps> = ({ letter, onClose }) => {
  
  // Simulation of automatic download
  useEffect(() => {
    if (letter.status === 'COMPLETED') {
      const timer = setTimeout(() => {
        const link = document.createElement('a');
        link.href = letter.fileUrl;
        link.download = `${letter.letterNumber}_Final.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success(`Automatic Download Triggered: ${letter.letterNumber}`);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [letter.status, letter.fileUrl, letter.letterNumber]);

  const getStatusColor = (status: LetterStatus) => {
    switch(status) {
      case 'COMPLETED': return 'bg-emerald-500 text-white';
      case 'IN_PROGRESS': return 'bg-orange-500 text-white';
      case 'ROLLBACK': return 'bg-red-500 text-white';
      case 'UPLOADED': return 'bg-slate-500 text-white';
      default: return 'bg-blue-600 text-white';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex justify-end">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black ${getStatusColor(letter.status)}`}>
               {letter.status === 'COMPLETED' ? <CheckCircle2 /> : <Clock />}
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900">Document Tracker</h2>
              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-bold text-sm uppercase">{letter.letterNumber}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="text-blue-600 font-bold text-xs uppercase">{letter.status.replace('_', ' ')}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">
            <X size={24} className="text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-10 space-y-12">
          {/* General Information */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
               <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">General Information</h3>
               <span className="text-xs text-slate-400 font-medium">Received: {new Date(letter.receivedDate).toLocaleDateString()}</span>
            </div>
            <div className="bg-slate-50/50 rounded-[2.5rem] p-8 space-y-8 border border-slate-100">
              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2 block">Subject / Title</label>
                <p className="text-xl font-black text-slate-900 leading-tight">{letter.title}</p>
              </div>
              
              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2 block">Detailed Summary</label>
                <p className="text-slate-600 leading-relaxed font-medium">{letter.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-4 border-t border-slate-200/50">
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider block">Origin / Sender</label>
                  <div className="flex items-center gap-2 text-slate-900 font-bold">
                    <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center"><UserIcon size={12}/></div>
                    {letter.sender}
                  </div>
                </div>
                <div className="space-y-1 text-right">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider block">Current Holder</label>
                  <p className="text-slate-900 font-black">{letter.currentAssigneeRole.replace('_', ' ')}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Document Section */}
          <section className="space-y-6">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Original Document</h3>
            <div className="group relative overflow-hidden bg-slate-900 rounded-[2.5rem] p-8 border-4 border-white shadow-2xl">
               <div className="absolute top-0 left-0 w-full h-full opacity-10">
                  <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/60451a37-4da1-460d-a764-f657577884d9/letter-document-scan-a51c4a00-1736427301017.webp" className="w-full h-full object-cover" />
               </div>
               <div className="relative z-10 flex items-center justify-between">
                 <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white">
                      <Paperclip size={32} />
                    </div>
                    <div>
                      <p className="text-white font-black text-lg">{letter.letterNumber}.pdf</p>
                      <p className="text-white/50 text-xs font-bold uppercase tracking-widest">Official Scan \u2022 1.4 MB</p>
                    </div>
                 </div>
                 <div className="flex gap-3">
                    <button 
                      onClick={() => window.open(letter.fileUrl, '_blank')}
                      className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-sm hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 shadow-xl shadow-slate-900/50"
                    >
                      <Plus size={18} />
                      Preview
                    </button>
                    {letter.status === 'COMPLETED' && (
                      <button 
                        onClick={() => {
                           const link = document.createElement('a');
                           link.href = letter.fileUrl;
                           link.download = `${letter.letterNumber}_Final.pdf`;
                           link.click();
                        }}
                        className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center hover:bg-emerald-600 transition-colors shadow-xl shadow-emerald-900/50"
                      >
                        <Download size={22} />
                      </button>
                    )}
                 </div>
               </div>
            </div>
          </section>

          {/* Workflow History */}
          <section className="space-y-8 pb-10">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-3">
              <History size={16} />
              Workflow Timeline
            </h3>
            
            <div className="space-y-10 relative before:absolute before:left-[19px] before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-100 before:content-['']">
              {letter.history.map((item, idx) => (
                <div key={idx} className="relative pl-14 group">
                  <div className={`absolute left-0 top-1 w-10 h-10 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10 transition-colors ${idx === 0 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'}`}>
                    {idx === 0 ? <Plus size={16} /> : <ArrowRight size={16} />}
                  </div>
                  
                  <div className="bg-slate-50 border border-slate-100 p-6 rounded-[2rem] group-hover:bg-white group-hover:shadow-xl group-hover:shadow-slate-200/50 transition-all">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <div>
                        <p className="font-black text-slate-900 text-lg">{item.action}</p>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                          {new Date(item.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-100 shadow-sm self-start">
                        <img 
                          src={mockUsers.find(u => u.id === item.performedBy)?.avatar} 
                          className="w-6 h-6 rounded-full" 
                          alt="" 
                        />
                        <span className="text-xs font-black text-slate-600">{mockUsers.find(u => u.id === item.performedBy)?.name || 'System'}</span>
                      </div>
                    </div>
                    
                    {item.comment && (
                      <div className="relative p-4 bg-white/50 rounded-2xl border border-slate-100 italic text-slate-600 text-sm font-medium">
                        "{item.comment}"
                      </div>
                    )}

                    {item.targetRole && (
                      <div className="mt-4 flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase text-slate-400">Directed to:</span>
                        <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{item.targetRole.replace('_', ' ')}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};