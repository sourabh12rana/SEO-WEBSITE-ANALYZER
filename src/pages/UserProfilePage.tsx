import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Check, Save } from 'lucide-react';

interface UserProfilePageProps {
  onNavigateHistory: () => void;
}

export const UserProfilePage: React.FC<UserProfilePageProps> = ({ onNavigateHistory }) => {
  const { user, logout, savedAudits } = useAuth();
  const [name, setName] = useState(user?.name || 'Sourabh Rana');
  const [email, setEmail] = useState(user?.email || 'sourabh12rana@gmail.com');
  const [savedMsg, setSavedMsg] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0a0b10] p-4">
        <p className="text-sm text-slate-500 dark:text-gray-400">Please sign in to view your profile.</p>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  const avgScore = savedAudits.length > 0
    ? Math.round(savedAudits.reduce((acc, curr) => acc + curr.overallScore, 0) / savedAudits.length)
    : 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0b10] py-16 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={user.name}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-indigo-500/20 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                  {user.name}
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20">
                  {user.plan} Member
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">{user.email}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-red-400 bg-rose-50 dark:bg-red-500/10 hover:bg-rose-100 dark:hover:bg-red-500/20 border border-rose-200 dark:border-red-500/20 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>

        {/* Profile Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-xs">
            <span className="text-xs text-slate-500 dark:text-gray-400 font-semibold block">Total Audits Stored</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {savedAudits.length}
            </div>
            <button
              onClick={onNavigateHistory}
              className="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold hover:underline mt-2 block cursor-pointer"
            >
              View Full History →
            </button>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-xs">
            <span className="text-xs text-slate-500 dark:text-gray-400 font-semibold block">Average SEO Score</span>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
              {avgScore}%
            </div>
            <span className="text-[11px] text-slate-400 dark:text-gray-500 mt-2 block">
              Across all scanned properties
            </span>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-xs">
            <span className="text-xs text-slate-500 dark:text-gray-400 font-semibold block">Active Subscription</span>
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
              Pro Plan
            </div>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-2 block">
              Unlimited Scans & PDFs
            </span>
          </div>
        </div>

        {/* Account Details Form */}
        <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm">
          <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4">
            Account Preferences
          </h3>

          {savedMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Changes updated successfully!
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4 max-w-lg">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-[#1b1e2b] text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-[#1b1e2b] text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" /> Save Changes
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
