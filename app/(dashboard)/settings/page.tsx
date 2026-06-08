'use client';

import React from 'react';
import { useMoodStore, MOOD_THEMES } from '@/features/mood-detector/store';
import { Settings, Shield, Bell, Eye, LogOut, BarChart3 } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const { mood } = useMoodStore();
  const activeTheme = MOOD_THEMES[mood];

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header */}
      <div className="bg-white/60 border border-slate-200/50 backdrop-blur-sm p-6 rounded-3xl flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-sm">
          <Settings className="w-5.5 h-5.5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">User Settings</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage your user profile and encryption keys.</p>
        </div>
      </div>

      {/* Forms & Options list */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-6 shadow-sm flex flex-col gap-6">
        {/* Account Info */}
        <div>
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Profile Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Display Name</label>
              <input type="text" defaultValue="Bogdan Nikitin" className="w-full text-sm bg-slate-100/50 border border-slate-100 rounded-xl px-3 py-2.5 outline-none font-semibold text-slate-800" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Username</label>
              <input type="text" defaultValue="@nikitinteam" className="w-full text-sm bg-slate-100/50 border border-slate-100 rounded-xl px-3 py-2.5 outline-none font-semibold text-slate-800" />
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Security & Privacy</h3>
          <div className="flex flex-col gap-3">
            {[
              { icon: Shield, label: 'Zero-Knowledge Vault Password', desc: 'Required to decrypt local journals and media recordings.' },
              { icon: Bell, label: 'Mood Adaptivity Notifications', desc: 'Ping you periodically when it detects shift in usage sentiment.' },
              { icon: Eye, label: 'Incognito Memory Mode', desc: 'Skip feeding session history to local model context.' }
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center justify-between p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-600">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 leading-tight">{item.label}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-slate-600 border border-slate-200 hover:border-slate-400 px-3 py-1.5 rounded-lg bg-white">
                    Configure
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Insights & Analytics */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">AI Insights & Analytics</h3>
          <div className="flex items-center justify-between p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-[#8B5CF6]">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-800 leading-tight">AI Insights Dashboard</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">View your personalized self-awareness charts, growth patterns, and weekly mood logs.</p>
              </div>
            </div>
            <Link href="/insights" className="text-[10px] font-bold text-white bg-[#8B5CF6] hover:bg-[#7c4dff] px-3.5 py-2.5 rounded-xl transition-all shadow-sm">
              View Dashboard
            </Link>
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end pt-4 border-t border-slate-100">
          <button
            style={{ backgroundColor: activeTheme.accent }}
            className="text-white font-bold text-xs px-5 py-3 rounded-xl hover:scale-102 transition-transform shadow-sm"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}