"use client";

import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    name: "",
    email: "",
    password: "",
    notifications: true,
  });

  // Load settings from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("settings");
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  // Save settings
  const handleSave = () => {
    localStorage.setItem("settings", JSON.stringify(settings));
    alert("Settings saved successfully ✅");
  };

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">⚙️ Settings</h1>

      <div className="bg-white/10 backdrop-blur-md border border-gray-700 p-6 rounded-xl shadow-lg">
        <div className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 font-semibold">Name</label>
            <input
              type="text"
              value={settings.name}
              onChange={(e) => setSettings({ ...settings, name: e.target.value })}
              className="w-full p-2 rounded-md bg-white/20 placeholder-gray-300 text-gray-200 border border-gray-600 focus:outline-none"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full p-2 rounded-md bg-white/20 placeholder-gray-300 text-gray-200 border border-gray-600 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Password</label>
            <input
              type="password"
              value={settings.password}
              onChange={(e) => setSettings({ ...settings, password: e.target.value })}
              className="w-full p-2 rounded-md bg-white/20 placeholder-gray-300 text-gray-200 border border-gray-600 focus:outline-none"
              placeholder="Enter new password"
            />
          </div>

          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
              className="h-4 w-4 rounded accent-indigo-600"
            />
            <span className="text-gray-200 font-medium">Enable Notifications</span>
          </div>

          <div className="mt-4">
            <button
              onClick={handleSave}
              className="bg-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-500 transition"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
