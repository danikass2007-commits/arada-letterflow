import React, { useState } from 'react';
import { UserPlus, Shield, Trash2, Edit2, PlayCircle, PlusCircle } from 'lucide-react';
import { User, Role } from '../types';
import { mockUsers } from '../data/mock';
import { toast } from 'sonner';

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  
  const roles: Role[] = ['ADMIN', 'SECRETARY', 'MANAGER', 'DIRECTOR', 'TEAM_LEADER', 'OFFICER'];

  // Although these functions are removed from UI buttons, keeping them as logic handlers
  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
    toast.success('User removed successfully');
  };

  const handleTakeAction = (userName: string) => {
    toast.info(`Triggering action workflow for: ${userName}`);
  };

  const handleCreateRole = () => {
    toast.success('Opening role creation wizard...');
  };

  const handleCreateUser = () => {
    toast.success('Opening user creation wizard...');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">User Control Center</h2>
          <p className="text-slate-500 font-medium">Manage organizational access and role hierarchy</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleCreateRole}
            className="px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
          >
            <PlusCircle size={16} />
            Create Role
          </button>
          <button 
            onClick={handleCreateUser}
            className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
          >
            <UserPlus size={16} />
            Create User
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/30">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">User Details</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Access Tier</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Workflow</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img src={user.avatar} className="w-11 h-11 rounded-2xl border border-slate-200 shadow-sm" alt="" />
                        <div>
                          <p className="font-black text-slate-900">{user.name}</p>
                          <p className="text-xs font-medium text-slate-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-[10px] font-black rounded-lg border border-blue-100 uppercase tracking-wider">
                          {user.role.replace('_', ' ')}
                        </span>
                        {user.department && (
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">
                            · {user.department}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button 
                        onClick={() => handleTakeAction(user.name)}
                        className="px-4 py-2 bg-slate-50 text-slate-600 hover:bg-blue-600 hover:text-white rounded-xl transition-all font-black text-[10px] uppercase tracking-widest flex items-center gap-2 ml-auto"
                      >
                        <PlayCircle size={14} />
                        Take Action
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
            <Shield className="absolute -right-8 -bottom-8 w-40 h-40 text-white/10 rotate-12" />
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                <Shield size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-black mb-2">Role Permissions</h3>
              <p className="text-blue-100 text-sm font-medium mb-8 leading-relaxed">Review and configure access controls for organizational tiers within the portal.</p>
              
              <div className="space-y-3">
                {roles.map((r, i) => (
                  <div key={i} className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10 hover:bg-white/20 transition-all cursor-default">
                    <span>{r.replace('_', ' ')}</span>
                    <span className="text-blue-200">Active Pool</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={handleCreateRole}
                className="w-full mt-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-lg"
              >
                Create New Role
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200">
             <h4 className="font-black text-slate-900 mb-2">Policy Notice</h4>
             <p className="text-xs text-slate-400 font-medium leading-relaxed">
               As an administrator, you are authorized to create users and roles. Modification or deletion of existing identities is restricted to preserve system integrity.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;