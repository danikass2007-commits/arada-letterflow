import React from 'react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Database, 
  Globe, 
  Lock, 
  User as UserIcon,
  Palette,
  Eye,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner';

const Settings: React.FC = () => {
  const sections = [
    {
      id: 'account',
      title: 'Account Settings',
      description: 'Manage your profile and personal information',
      icon: UserIcon,
      options: [
        { label: 'Profile Information', desc: 'Update your name and email' },
        { label: 'Security', desc: 'Manage your password and 2FA' },
      ]
    },
    {
      id: 'notifications',
      title: 'Notification Preferences',
      description: 'Choose what updates you receive',
      icon: Bell,
      options: [
        { label: 'Email Alerts', desc: 'When a letter is assigned to you' },
        { label: 'Push Notifications', desc: 'System updates and reminders' },
      ]
    },
    {
      id: 'system',
      title: 'System Configuration',
      description: 'Global settings for Arada Land Portal',
      icon: SettingsIcon,
      options: [
        { label: 'Database Status', desc: 'View connection and storage health' },
        { label: 'API Keys', desc: 'Manage external service integrations' },
      ]
    },
    {
      id: 'appearance',
      title: 'Appearance',
      description: 'Customize your visual experience',
      icon: Palette,
      options: [
        { label: 'Theme', desc: 'Light, Dark, or System default' },
        { label: 'Typography', desc: 'Adjust font size and readability' },
      ]
    }
  ];

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-black text-slate-900">System Settings</h1>
        <p className="text-slate-500 font-medium text-lg mt-2">Configure and manage your portal environment</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sections.map((section) => (
          <div key={section.id} className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-xl shadow-slate-200/40 hover:border-blue-200 transition-all">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-slate-50 text-blue-600 rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm">
                <section.icon size={28} />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">{section.title}</h3>
                <p className="text-sm font-medium text-slate-400">{section.description}</p>
              </div>
            </div>

            <div className="space-y-4">
              {section.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => toast.info(`Accessing ${option.label}...`)}
                  className="w-full text-left p-4 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-100 rounded-2xl transition-all group"
                >
                  <p className="font-bold text-sm mb-1">{option.label}</p>
                  <p className="text-xs opacity-70 font-medium group-hover:text-blue-50">{option.desc}</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-red-50 rounded-[2.5rem] border border-red-100 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="text-red-900 font-black text-lg">Danger Zone</h4>
          <p className="text-red-700/70 text-sm font-medium">Irreversible actions for system maintenance</p>
        </div>
        <button className="px-8 py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-700 transition-all flex items-center gap-3">
          <Trash2 size={16} />
          Wipe Cache & Resync
        </button>
      </div>
    </div>
  );
};

export default Settings;