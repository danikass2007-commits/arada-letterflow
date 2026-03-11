import React, { useState, useMemo } from 'react';
import { X, Send, UserCheck, FileUp, AlertTriangle, Clock, CheckCircle2 } from 'lucide-react';
import { Letter, User, Role, LetterStatus } from '../types';
import { mockUsers } from '../data/mock';

interface LetterActionModalProps {
  letter: Letter;
  user: User;
  onClose: () => void;
  onSubmit: (letterId: string, updates: Partial<Letter>, historyEntry: any) => void;
}

const LetterActionModal: React.FC<LetterActionModalProps> = ({ letter, user, onClose, onSubmit }) => {
  const [comment, setComment] = useState('');
  const [selectedTarget, setSelectedTarget] = useState('');
  
  // Get assignable users based on role
  const assignableUsers = useMemo(() => {
    switch (user.role) {
      case 'MANAGER':
        return mockUsers.filter(u => u.role === 'DIRECTOR');
      case 'DIRECTOR':
        return mockUsers.filter(u => u.role === 'TEAM_LEADER');
      case 'TEAM_LEADER':
        return mockUsers.filter(u => u.role === 'OFFICER');
      default:
        return [];
    }
  }, [user.role]);

  const handleForwardAction = () => {
    if (!selectedTarget) return;

    let nextStatus: LetterStatus;
    let nextRole: Role;

    switch (user.role) {
      case 'MANAGER':
        nextStatus = 'PENDING_DIRECTOR';
        nextRole = 'DIRECTOR';
        break;
      case 'DIRECTOR':
        nextStatus = 'PENDING_TEAM_LEADER';
        nextRole = 'TEAM_LEADER';
        break;
      case 'TEAM_LEADER':
        nextStatus = 'PENDING_OFFICER';
        nextRole = 'OFFICER';
        break;
      default:
        return;
    }

    const targetUser = mockUsers.find(u => u.id === selectedTarget);

    const historyEntry = {
      id: 'h-' + Date.now(),
      action: `Assigned to ${targetUser?.name || 'Next level'}`,
      performedBy: user.id,
      timestamp: new Date().toISOString(),
      comment,
      targetRole: nextRole,
      targetUser: selectedTarget
    };

    onSubmit(letter.id, { 
      status: nextStatus, 
      currentAssigneeRole: nextRole,
      assignedToUser: selectedTarget 
    }, historyEntry);
  };

  const handleOfficerStatusChange = (status: LetterStatus) => {
    const historyEntry = {
      id: 'h-' + Date.now(),
      action: status === 'COMPLETED' ? 'Marked as Completed' : (status === 'IN_PROGRESS' ? 'Started Working' : 'Returned / Rollback'),
      performedBy: user.id,
      timestamp: new Date().toISOString(),
      comment
    };

    onSubmit(letter.id, { status }, historyEntry);
  };

  const isOfficer = user.role === 'OFFICER';

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-6">
      <div className="bg-white rounded-[2.5rem] w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Process Letter Workflow</h2>
            <p className="text-sm text-slate-500 font-medium">Tracking #: {letter.letterNumber}</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">
            <X size={24} className="text-slate-400" />
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Action Choice */}
          {!isOfficer ? (
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <UserCheck size={18} className="text-blue-500" />
                Assign to Personnel
              </label>
              <div className="grid grid-cols-1 gap-3">
                {assignableUsers.map(u => (
                  <button
                    key={u.id}
                    onClick={() => setSelectedTarget(u.id)}
                    className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${
                      selectedTarget === u.id 
                        ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-lg shadow-blue-100' 
                        : 'border-slate-100 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} className="w-10 h-10 rounded-full border border-white shadow-sm" alt="" />
                      <div className="text-left">
                        <p className="font-bold text-sm">{u.name}</p>
                        <p className="text-[10px] font-black uppercase opacity-60">{u.department || u.role}</p>
                      </div>
                    </div>
                    {selectedTarget === u.id && <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center"><CheckCircle2 size={12} className="text-white" /></div>}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
               <label className="text-sm font-bold text-slate-700">Update Status</label>
               <div className="grid grid-cols-3 gap-4">
                  {[
                    { status: 'IN_PROGRESS' as LetterStatus, label: 'In Process', icon: Clock, color: 'orange' },
                    { status: 'COMPLETED' as LetterStatus, label: 'Complete', icon: CheckCircle2, color: 'emerald' },
                    { status: 'ROLLBACK' as LetterStatus, label: 'Rollback', icon: AlertTriangle, color: 'red' }
                  ].map(item => (
                    <button 
                      key={item.status}
                      onClick={() => handleOfficerStatusChange(item.status)}
                      className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all group ${
                        letter.status === item.status 
                        ? `bg-${item.color}-50 border-${item.color}-200 text-${item.color}-700` 
                        : 'bg-slate-50 border-slate-100 hover:border-slate-200 text-slate-500'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        letter.status === item.status ? `bg-${item.color}-600 text-white shadow-lg` : 'bg-slate-200 text-slate-500'
                      }`}>
                        <item.icon size={20} />
                      </div>
                      <span className="font-bold text-xs">{item.label}</span>
                    </button>
                  ))}
               </div>
            </div>
          )}

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700">Action Feedback / Comments</label>
            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Explain why this assignment/action is being taken..."
              rows={4}
              className="w-full p-5 bg-slate-50 border border-slate-200 rounded-3xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none font-medium text-slate-700"
            />
          </div>
        </div>

        {!isOfficer && (
          <div className="p-8 bg-slate-50 flex gap-4 border-t border-slate-100">
            <button 
              onClick={onClose}
              className="flex-1 py-4 px-6 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-100 transition-colors shadow-sm"
            >
              Discard Action
            </button>
            <button 
              disabled={!selectedTarget}
              onClick={handleForwardAction}
              className="flex-[2] py-4 px-6 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-3 text-lg"
            >
              Forward Task
              <Send size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LetterActionModal;