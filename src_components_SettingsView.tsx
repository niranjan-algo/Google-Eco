/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserProfile, EmissionItem } from "../types";
import { Settings, Shield, Mail, Calendar, Key, User, Download, Check, RefreshCw, AlertCircle } from "lucide-react";

interface SettingsViewProps {
  userProfile: UserProfile;
  onChangeProfile: (profile: UserProfile) => void;
  emissions: EmissionItem[];
}

export default function SettingsView({ userProfile, onChangeProfile, emissions }: SettingsViewProps) {
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [location, setLocation] = useState(userProfile.location);

  // Connection togglers (mock OAuth)
  const [gmailConnected, setGmailConnected] = useState(true);
  const [gcalConnected, setGcalConnected] = useState(false);

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    setTimeout(() => {
      onChangeProfile({
        ...userProfile,
        name: name,
        email: email,
        location: location
      });
      setSaving(false);
      setSuccess(true);
    }, 1000);
  };

  const handleExportData = () => {
    // Generate clean CSV representation of logged emissions
    const headers = ["ID", "Category", "Amount_KgCO2", "MoneySaved_USD", "Details", "Date", "Source"];
    const rows = emissions.map((item) => [
      item.id,
      item.category,
      item.amountKg,
      item.costSaved,
      `"${item.details.replace(/"/g, '""')}"`,
      item.date,
      item.source
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `GoogleEco_Emissions_Audit_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header Overview */}
      <div className="bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#2d5016]" /> Applet Settings & Services
          </h2>
          <p className="text-xs text-gray-500">Configure OAuth links, update user settings, and manage persistent carbon logs</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: User Identity Form */}
        <div className="lg:col-span-7 bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-sans font-semibold text-base text-gray-800 flex items-center gap-1.5 border-b border-gray-100 pb-2">
            <User className="w-4.5 h-4.5 text-[#4a7c2f]" /> User Information Profile
          </h3>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Nickname / Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-[#e8e8e4] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2d5016]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Email Account</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#e8e8e4] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2d5016]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Metropolitan City Location (Affects regional grid multipliers)</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white border border-[#e8e8e4] rounded-xl px-3 py-2 text-sm focus:outline-none"
              />
            </div>

            {success && (
              <div className="p-3 bg-green-50 text-[#2d8f4f] text-xs font-semibold rounded-xl flex items-center gap-2 border border-green-100">
                <Check className="w-4 h-4" /> Profile parameters adjusted successfully!
              </div>
            )}

            <button
              type="submit"
              id="btn-settings-save"
              className="bg-[#2d5016] hover:bg-[#345c1a] cursor-pointer text-[#fafaf8] text-xs font-bold py-2.5 px-5 rounded-full transition-all active:scale-95 shadow"
            >
              {saving ? "Saving changes..." : "Save Profile"}
            </button>
          </form>
        </div>

        {/* Right column: Connect external APIs & Mock OAuth toggles */}
        <div className="lg:col-span-5 space-y-6">
          {/* Automated Integrations togglers */}
          <div className="bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-sans font-semibold text-base text-gray-800 flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <Shield className="w-4.5 h-4.5 text-[#d4a574]" /> Connect OAuth integrations
            </h3>

            <div className="space-y-3">
              {/* Oauth Switch 1: Gmail */}
              <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl">
                <div className="flex items-center gap-2.5 text-xs">
                  <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-800 block">Google Email Receipt Parser</span>
                    <span className="text-gray-400">Weeky background receipts scan</span>
                  </div>
                </div>
                <button
                  onClick={() => setGmailConnected(!gmailConnected)}
                  className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-all ${
                    gmailConnected ? "bg-emerald-600 justify-end" : "bg-gray-300 justify-start"
                  }`}
                >
                  <span className="bg-white w-4 h-4 rounded-full shadow" />
                </button>
              </div>

              {/* Oauth Switch 2: Google Calendar */}
              <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl">
                <div className="flex items-center gap-2.5 text-xs">
                  <Calendar className="w-4 h-4 text-[#d4a574] shrink-0" />
                  <div>
                    <span className="font-bold text-gray-800 block">Google Calendar Sync</span>
                    <span className="text-gray-400">Deduces meeting commute miles</span>
                  </div>
                </div>
                <button
                  onClick={() => setGcalConnected(!gcalConnected)}
                  className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-all ${
                    gcalConnected ? "bg-emerald-600 justify-end" : "bg-gray-300 justify-start"
                  }`}
                >
                  <span className="bg-white w-4 h-4 rounded-full shadow" />
                </button>
              </div>
            </div>
          </div>

          {/* Export tools */}
          <div className="bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm space-y-3">
            <h3 className="font-sans font-bold text-sm text-gray-800">Export carbon ledger</h3>
            <p className="text-xs text-gray-500">Download a full legal emissions audit in clean CSV format for corporate or household offset taxes.</p>
            <button
              onClick={handleExportData}
              id="btn-settings-export"
              className="inline-flex items-center gap-1.5 bg-[#4a7c2f] hover:bg-[#5b943e] cursor-pointer text-white px-4 py-2.5 rounded-xl font-medium text-xs transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" /> Export emissions CSV spreadsheet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
