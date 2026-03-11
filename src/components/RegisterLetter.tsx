import React, { useState } from 'react';
import { Send, Upload, X, FileText, Calendar, User } from 'lucide-react';
import { User as UserType, Letter } from '../types';
import { toast } from 'sonner';

interface RegisterLetterProps {
  onSuccess: (letter: Letter) => void;
  user: UserType;
}

const RegisterLetter: React.FC<RegisterLetterProps> = ({ onSuccess, user }) => {
  const [formData, setFormData] = useState({
    title: '',
    sender: '',
    description: '',
    receivedDate: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.sender) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newLetter: Letter = {
      id: Math.random().toString(36).substr(2, 9),
      letterNumber: `ARADA/2024/${Math.floor(100 + Math.random() * 900)}`,
      ...formData,
      status: 'UPLOADED',
      currentAssigneeRole: 'MANAGER',
      fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      history: [{
        id: 'h-' + Date.now(),
        action: 'Uploaded and Registered',
        performedBy: user.id,
        timestamp: new Date().toISOString(),
        comment: 'Initial entry'
      }]
    };

    onSuccess(newLetter);
    toast.success('Letter registered successfully and forwarded to Manager!');
    setFormData({
      title: '',
      sender: '',
      description: '',
      receivedDate: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/40">
      <div className="p-10 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-3xl font-black text-slate-900">Register New Letter</h2>
        <p className="text-slate-500 font-medium mt-1">Scan and upload incoming administration mail to initiate workflow</p>
      </div>

      <form onSubmit={handleSubmit} className="p-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <FileText size={16} className="text-blue-500" />
              Letter Subject / Title *
            </label>
            <input 
              required
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              placeholder="e.g., Boundary Dispute Complaint"
              className="w-full p-5 bg-slate-50 border border-slate-200 rounded-3xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <User size={16} className="text-blue-500" />
              Sender Information *
            </label>
            <input 
              required
              value={formData.sender}
              onChange={e => setFormData({...formData, sender: e.target.value})}
              placeholder="e.g., City Planning Dept"
              className="w-full p-5 bg-slate-50 border border-slate-200 rounded-3xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Calendar size={16} className="text-blue-500" />
              Received Date
            </label>
            <input 
              type="date"
              value={formData.receivedDate}
              onChange={e => setFormData({...formData, receivedDate: e.target.value})}
              className="w-full p-5 bg-slate-50 border border-slate-200 rounded-3xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
            />
          </div>

          <div className="space-y-3">
             <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Upload size={16} className="text-blue-500" />
              Upload Scan (PDF)
            </label>
            <div className="w-full p-5 border-2 border-dashed border-slate-200 rounded-3xl flex items-center justify-center gap-3 text-slate-500 hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer bg-slate-50/50">
              <Upload size={20} className="text-slate-400" />
              <span className="font-bold">Select File to Upload</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-700">Detailed Description</label>
          <textarea 
            rows={5}
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
            placeholder="Provide a brief summary of the letter content..."
            className="w-full p-5 bg-slate-50 border border-slate-200 rounded-3xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none font-medium"
          />
        </div>

        <div className="flex justify-end pt-6">
          <button 
            type="submit"
            className="px-12 py-5 bg-blue-600 text-white rounded-[2rem] font-black hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center gap-4 text-lg"
          >
            Register & Dispatch to Manager
            <Send size={22} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegisterLetter;