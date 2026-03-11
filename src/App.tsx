import React, { useState, useEffect, useMemo } from 'react';
import { Toaster, toast } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowRight,
  User as UserIcon,
  ShieldCheck,
  Building2,
  Bell
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardStats from './components/DashboardStats';
import LetterCard from './components/LetterCard';
import LetterActionModal from './components/LetterActionModal';
import { LetterDetailView } from './components/LetterDetailView';
import RegisterLetter from './components/RegisterLetter';
import UserManagement from './components/UserManagement';
import Settings from './components/Settings';

import { Letter, User, AuthState, Role } from './types';
import { mockLetters, mockUsers } from './data/mock';

const App: React.FC = () => {
  const [authState, setAuthState] = useState<AuthState>((({
    user: mockUsers[1], // Start as Secretary for demo
    isAuthenticated: true,
  })));

  const [letters, setLetters] = useState<Letter[]>(mockLetters);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const [actionLetter, setActionLetter] = useState<Letter | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const handleLogout = () => {
    setAuthState({ user: null, isAuthenticated: false });
    setIsLoginModalOpen(true);
  };

  const handleLogin = (user: User) => {
    setAuthState({ user, isAuthenticated: true });
    setIsLoginModalOpen(false);
    toast.success(`Welcome, ${user.name}`);
    // Auto switch tab if Admin
    if (user.role === 'ADMIN') {
      setActiveTab('users');
    } else if (user.role === 'SECRETARY') {
      setActiveTab('dashboard');
    } else {
      setActiveTab('workflow');
    }
  };

  const updateLetter = (letterId: string, updates: Partial<Letter>, historyEntry: any) => {
    setLetters(prev => prev.map(l => {
      if (l.id === letterId) {
        const updatedLetter = {
          ...l,
          ...updates,
          history: [...l.history, historyEntry]
        };

        // Automatic download when completed by Officer
        if (updates.status === 'COMPLETED') {
           setTimeout(() => {
              const link = document.createElement('a');
              link.href = updatedLetter.fileUrl;
              link.download = `${updatedLetter.letterNumber}_Official.pdf`;
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              toast.info(`Download triggered for: ${updatedLetter.letterNumber}`);
           }, 500);
        }

        return updatedLetter;
      }
      return l;
    }));
    setActionLetter(null);
    toast.success('Action successfully recorded');
  };

  const addLetter = (newLetter: Letter) => {
    setLetters([newLetter, ...letters]);
    setActiveTab('letters');
  };

  // Filter letters for specific roles - My Tasks
  const taskLetters = useMemo(() => {
    if (!authState.user) return [];
    
    return letters.filter(l => {
      if (authState.user?.role === 'SECRETARY') return false;
      if (authState.user?.role === 'ADMIN') return true;
      
      // Check if it's assigned to current role
      const isRoleAssigned = l.currentAssigneeRole === authState.user?.role;
      
      // If it's specifically assigned to this user, or if it's a role pool (manager pool)
      if (isRoleAssigned) {
        if (l.assignedToUser) {
          return l.assignedToUser === authState.user?.id;
        }
        return true;
      }
      return false;
    }).filter(l => l.status !== 'COMPLETED'); // Hide completed from task list
  }, [letters, authState.user]);

  if (!authState.isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/318f28b3-3303-4141-84e4-38df283bd2ae/system-background-9f3c9d97-1773250994440.webp" alt="" className="w-full h-full object-cover" />
        </div>

        <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 relative z-10 border border-slate-100">
          <div className="flex flex-col items-center mb-10">
            <div className="w-24 h-24 bg-blue-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200 mb-8">
                 <Building2 className="text-white w-12 h-12" />
            </div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">Arada Land</h1>
            <p className="text-slate-500 font-medium tracking-wide">Administration System</p>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-100 pb-2">Select Demo Persona</p>
            {mockUsers.map(u => (
              <button
                key={u.id}
                onClick={() => handleLogin(u)}
                className="w-full group p-5 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-200 rounded-3xl transition-all flex items-center justify-between shadow-sm hover:shadow-xl hover:shadow-blue-200 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={u.avatar} className="w-12 h-12 rounded-2xl border-2 border-white shadow-sm" alt="" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div className="text-left">
                    <p className="font-black text-sm group-hover:text-white">{u.name}</p>
                    <p className="text-[10px] opacity-70 font-black uppercase tracking-wider">{u.role.replace('_', ' ')}</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <Toaster position="top-right" richColors closeButton />
      <Sidebar 
        role={authState.user!.role} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
      />
      
      <div className="flex-1 ml-64 min-h-screen flex flex-col">
        <Header user={authState.user} />
        
        <main className="pt-28 p-10 max-w-[1440px] mx-auto w-full flex-1">
          {activeTab === 'dashboard' && (
            <div className="space-y-12">
              <div className="flex justify-between items-end bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-200/40">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">Admin Portal</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <h1 className="text-5xl font-black text-slate-900">Greetings, {authState.user?.name.split(' ')[0]}</h1>
                  <p className="text-slate-500 font-medium text-lg mt-2">System check: {taskLetters.length} tasks require your attention today.</p>
                </div>
                <div className="flex gap-4">
                   <button className="w-14 h-14 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center hover:bg-slate-200 transition-all relative group shadow-sm font-black">
                     <Bell size={24} />
                     <span className="absolute top-4 right-4 w-3 h-3 bg-red-500 border-2 border-slate-100 rounded-full animate-ping"></span>
                   </button>
                   <div className="flex items-center gap-4 bg-emerald-50 px-6 py-2 rounded-2xl border border-emerald-100">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-black text-emerald-700 uppercase tracking-widest">Service Active</span>
                    </div>
                </div>
              </div>

              <DashboardStats role={authState.user!.role} letters={letters} />

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                <div className="xl:col-span-2 space-y-8">
                  <div className="flex items-center justify-between px-2">
                    <div>
                      <h2 className="text-2xl font-black text-slate-900">Recent Task Queue</h2>
                      <p className="text-slate-400 font-medium text-sm">Highest priority items in your workflow</p>
                    </div>
                    <button onClick={() => setActiveTab('workflow')} className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center gap-2">
                      Open Registry
                      <ArrowRight size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {taskLetters.length > 0 ? taskLetters.slice(0, 4).map(letter => (
                      <LetterCard 
                        key={letter.id} 
                        letter={letter} 
                        onView={setSelectedLetter}
                        onAction={setActionLetter}
                        role={authState.user!.role}
                      />
                    )) : (
                       <div className="col-span-2 bg-white rounded-[2.5rem] p-16 border-2 border-dashed border-slate-200 text-center">
                          <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <ShieldCheck size={40} className="text-emerald-500" />
                          </div>
                          <p className="text-xl font-black text-slate-900 mb-2">Queue Cleared</p>
                          <p className="text-slate-400 text-sm font-medium">You have no pending documents awaiting action.</p>
                       </div>
                    )}
                  </div>
                </div>

                <div className="space-y-8">
                   <div className="px-2">
                      <h2 className="text-2xl font-black text-slate-900">System Flow</h2>
                      <p className="text-slate-400 font-medium text-sm">Administrative Hierarchy</p>
                   </div>
                   <div className="bg-white rounded-[3rem] border border-slate-200 p-10 shadow-xl shadow-slate-200/40">
                      <div className="space-y-10">
                        {[ 
                          { label: 'Secretary', sub: 'Scanning & Upload' },
                          { label: 'Manager', sub: 'Routing & Dispatch' },
                          { label: 'Director', sub: 'Departmental Review' },
                          { label: 'Team Leader', sub: 'Execution Assignment' },
                          { label: 'Officer', sub: 'Technical Action' }
                        ].map((step, idx) => (
                           <div key={idx} className="flex gap-6 items-start group relative">
                              <div className="flex flex-col items-center">
                                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-black transition-all ${idx <= 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-100 scale-110' : 'bg-slate-100 text-slate-400 border border-slate-200 group-hover:bg-slate-200'}`}>
                                  {idx + 1}
                                </div>
                                {idx < 4 && <div className={`w-0.5 h-14 my-1 transition-all ${idx < 1 ? 'bg-blue-200' : 'bg-slate-100'}`}></div>}
                              </div>
                              <div className="pt-1">
                                <p className={`font-black text-lg ${idx <= 1 ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-500'}`}>{step.label}</p>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">{step.sub}</p>
                              </div>
                           </div>
                        ))}
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'letters' && (
            <div className="space-y-10">
               <div className="flex justify-between items-center bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-lg shadow-slate-200/40">
                  <div>
                    <h1 className="text-4xl font-black text-slate-900">Global Archive</h1>
                    <p className="text-slate-500 font-medium mt-1">Search and track every document in the system</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="relative">
                      <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input className="pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-3xl w-80 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium text-slate-900" placeholder="Search tracking ID..." />
                    </div>
                    <button className="p-4 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-slate-600 shadow-sm">
                      <Filter size={24} />
                    </button>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {letters.map(letter => (
                    <LetterCard 
                      key={letter.id} 
                      letter={letter} 
                      onView={setSelectedLetter}
                      onAction={setActionLetter}
                      role={authState.user!.role}
                    />
                 ))}
               </div>
            </div>
          )}

          {activeTab === 'workflow' && (
            <div className="space-y-10">
               <div className="bg-blue-600 p-12 rounded-[3rem] text-white shadow-2xl shadow-blue-200 overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 blur-3xl"></div>
                  <div className="relative z-10">
                    <h1 className="text-4xl font-black mb-2">My Assigned Actions</h1>
                    <p className="text-blue-100 font-medium text-lg">Documents waiting for your review and processing</p>
                  </div>
               </div>

               {taskLetters.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {taskLetters.map(letter => (
                      <LetterCard 
                        key={letter.id} 
                        letter={letter} 
                        onView={setSelectedLetter}
                        onAction={setActionLetter}
                        role={authState.user!.role}
                      />
                   ))}
                 </div>
               ) : (
                 <div className="bg-white rounded-[3rem] p-24 border border-slate-200 shadow-xl shadow-slate-200/40 flex flex-col items-center justify-center text-center">
                    <div className="w-32 h-32 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-8">
                      <ShieldCheck size={64} />
                    </div>
                    <h3 className="text-3xl font-black text-slate-900 mb-4">Zero Pending Actions</h3>
                    <p className="text-slate-500 max-w-md font-medium text-lg leading-relaxed">Your task queue is empty. You've completed all pending assignments for your role.</p>
                 </div>
               )}
            </div>
          )}

          {activeTab === 'upload' && (
            <RegisterLetter user={authState.user!} onSuccess={addLetter} />
          )}

          {activeTab === 'users' && (
            <UserManagement />
          )}

          {activeTab === 'settings' && (
            <Settings />
          )}
        </main>
      </div>

      <AnimatePresence>
        {selectedLetter && (
          <LetterDetailView 
            letter={selectedLetter} 
            onClose={() => setSelectedLetter(null)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {actionLetter && (
          <LetterActionModal 
            letter={actionLetter}
            user={authState.user!}
            onClose={() => setActionLetter(null)}
            onSubmit={updateLetter}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;