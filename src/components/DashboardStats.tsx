import React from 'react';
import { 
  FilePlus, 
  Send, 
  CheckCircle, 
  Clock, 
  Activity, 
  Users 
} from 'lucide-react';
import { Role, Letter } from '../types';

interface DashboardStatsProps {
  role: Role;
  letters: Letter[];
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ role, letters }) => {
  const stats = [
    { 
      label: 'Total Letters', 
      value: letters.length, 
      icon: Activity, 
      color: 'bg-blue-500', 
      bg: 'bg-blue-50' 
    },
    { 
      label: 'Pending Action', 
      value: letters.filter(l => l.status.includes('PENDING')).length, 
      icon: Clock, 
      color: 'bg-amber-500', 
      bg: 'bg-amber-50' 
    },
    { 
      label: 'Completed', 
      value: letters.filter(l => l.status === 'COMPLETED').length, 
      icon: CheckCircle, 
      color: 'bg-emerald-500', 
      bg: 'bg-emerald-50' 
    },
    { 
      label: 'Returned', 
      value: letters.filter(l => l.status === 'ROLLBACK').length, 
      icon: Send, 
      color: 'bg-red-500', 
      bg: 'bg-red-50' 
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-2xl ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active</span>
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900">{stat.value}</p>
            <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;