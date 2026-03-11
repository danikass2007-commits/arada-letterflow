import React from 'react';
import { 
  FileText, 
  Calendar, 
  ArrowRight, 
  ExternalLink,
  Download,
  AlertCircle,
  CheckCircle2,
  Clock,
  User as UserIcon,
  Shield
} from 'lucide-react';
import { Letter, LetterStatus } from '../types';

interface LetterCardProps {
  letter: Letter;
  onView: (letter: Letter) => void;
  onAction?: (letter: Letter) => void;
  role: string;
}

const statusConfig: Record<LetterStatus, { color: string, icon: any, label: string }> = {
  UPLOADED: { color: 'bg-slate-100 text-slate-700 border-slate-200', icon: FileText, label: 'Registered' },
  PENDING_DIRECTOR: { color: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock, label: 'With Director' },
  PENDING_TEAM_LEADER: { color: 'bg-indigo-100 text-indigo-700 border-indigo-200', icon: Clock, label: 'With Team Leader' },
  PENDING_OFFICER: { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: Clock, label: 'With Officer' },
  IN_PROGRESS: { color: 'bg-orange-100 text-orange-700 border-orange-200', icon: Clock, label: 'Processing' },
  COMPLETED: { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle2, label: 'Completed' },
  ROLLBACK: { color: 'bg-red-100 text-red-700 border-red-200', icon: AlertCircle, label: 'Returned' },
};

const LetterCard: React.FC<LetterCardProps> = ({ letter, onView, onAction, role }) => {
  const status = statusConfig[letter.status] || statusConfig.UPLOADED;

  const isAssignable = () => {
    if (letter.status === 'COMPLETED') return false;
    if (role === 'SECRETARY') return false;
    if (role === 'ADMIN') return true;
    return letter.currentAssigneeRole === role;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[2rem] p-6 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <div className={`px-4 py-1.5 rounded-full text-[10px] font-black border flex items-center gap-2 uppercase tracking-widest ${status.color}`}>
          <status.icon size={12} />
          {status.label}
        </div>
        <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-lg">{letter.letterNumber}</span>
      </div>

      <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-1">
        {letter.title}
      </h3>
      
      <p className="text-sm text-slate-500 mb-6 line-clamp-2 leading-relaxed h-10 font-medium">
        {letter.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="flex items-center gap-2 text-slate-400">
          <div className="w-7 h-7 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400"><Calendar size={14} /></div>
          <span className="text-[10px] font-black uppercase tracking-wider">{new Date(letter.receivedDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400 justify-end">
          <span className="text-[10px] font-black uppercase tracking-wider truncate">{letter.sender}</span>
          <div className="w-7 h-7 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400"><UserIcon size={14} /></div>
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-slate-100 flex gap-3">
        <button 
          onClick={() => onView(letter)}
          className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-black uppercase tracking-widest py-3 rounded-2xl transition-all flex items-center justify-center gap-2"
        >
          <ExternalLink size={16} />
          View
        </button>
        
        {letter.status === 'COMPLETED' ? (
          <button 
            onClick={() => {
                const link = document.createElement('a');
                link.href = letter.fileUrl;
                link.download = `${letter.letterNumber}_Final.pdf`;
                link.click();
            }}
            className="w-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl transition-all flex items-center justify-center shadow-lg shadow-emerald-200"
            title="Download Completed Document"
          >
            <Download size={20} />
          </button>
        ) : (isAssignable() && onAction) && (
          <button 
            onClick={() => onAction(letter)}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-widest py-3 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200 group-hover:scale-[1.02] active:scale-95"
          >
            Action
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default LetterCard;