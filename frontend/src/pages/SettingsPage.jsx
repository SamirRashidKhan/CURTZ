import React from 'react';
import { Bell, Check, Download, Film, ImageIcon, Palette, Save, Shield, Sparkles, Type } from 'lucide-react';

function ToggleRow({ title, description, enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-4 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 text-left transition hover:bg-gray-50 dark:hover:bg-zinc-900"
    >
      <div>
        <div className="text-sm font-medium text-gray-900 dark:text-white">{title}</div>
        <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{description}</div>
      </div>
      <span
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${enabled ? 'bg-blue-600' : 'bg-gray-200 dark:bg-zinc-700'
          }`}
      >
        <span
          className={`absolute h-5 w-5 rounded-full bg-white shadow transition ${enabled ? 'translate-x-5' : 'translate-x-0.5'
            }`}
        />
      </span>
    </button>
  );
}

function FieldLabel({ icon: Icon, title, helper }) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-gray-400">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <div className="text-sm font-medium text-gray-900 dark:text-white">{title}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400">{helper}</div>
      </div>
    </div>
  );
}

export default function SettingsPage({ activeView, settingsState, updateSetting, brandKit, updateBrandKit, saveBrandKit, setMessage }) {
  const cards = [
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        ['emailReports', 'Email reports', 'Receive weekly performance reports.'],
        ['pushAlerts', 'Push alerts', 'Get notified when renders complete.'],
      ],
    },
    {
      title: 'Production',
      icon: Sparkles,
      items: [
        ['autoSave', 'Auto save drafts', 'Keep prompt changes saved automatically.'],
        ['highQualityExports', 'High quality exports', 'Default to highest export quality.'],
      ],
    },
    {
      title: 'Security',
      icon: Shield,
      items: [
        ['teamApproval', 'Team approval', 'Require approval before final export.'],
        ['watermarkPreview', 'Watermark previews', 'Apply watermarks to shared drafts.'],
      ],
    },
  ];

  const fontOptions = ['Inter', 'Poppins', 'DM Sans', 'Playfair Display'];
  const outroOptions = ['Cinematic End Slate', 'Minimal Logo Fade', 'Social CTA Outro', 'Product Spotlight Exit'];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <section className="fade-in">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-500 dark:text-blue-400">
            {activeView.label}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-500 dark:text-green-400">
            <span className="status-dot" />
            Workspace controls
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">{activeView.title}</h1>
        <p className="mt-1.5 max-w-3xl text-sm text-gray-500 dark:text-gray-400">{activeView.subtitle}</p>
      </section>

      {/* Main Content */}
      <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* Brand Kit */}
          <div className="rounded-xl bg-white dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 dark:text-blue-400">
                <Palette className="h-5 w-5" />
              </span>
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">Brand Kit System</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Save colors, fonts, and identity for every production.</div>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {/* Brand Colors */}
              <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <FieldLabel icon={Palette} title="Brand colors" helper="Primary and accent palette" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs font-medium text-gray-500 dark:text-gray-400">Primary</span>
                    <div className="flex items-center gap-2 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-2">
                      <input
                        type="color"
                        value={brandKit.primaryColor}
                        onChange={(event) => updateBrandKit('primaryColor', event.target.value)}
                        className="h-8 w-8 cursor-pointer rounded border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={brandKit.primaryColor}
                        onChange={(event) => updateBrandKit('primaryColor', event.target.value)}
                        className="w-full text-sm text-gray-900 dark:text-white outline-none"
                      />
                    </div>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-medium text-gray-500 dark:text-gray-400">Accent</span>
                    <div className="flex items-center gap-2 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-2">
                      <input
                        type="color"
                        value={brandKit.accentColor}
                        onChange={(event) => updateBrandKit('accentColor', event.target.value)}
                        className="h-8 w-8 cursor-pointer rounded border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={brandKit.accentColor}
                        onChange={(event) => updateBrandKit('accentColor', event.target.value)}
                        className="w-full text-sm text-gray-900 dark:text-white outline-none"
                      />
                    </div>
                  </label>
                </div>
              </div>

              {/* Font System */}
              <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <FieldLabel icon={Type} title="Font system" helper="Type direction for titles" />
                <select
                  value={brandKit.fontFamily}
                  onChange={(event) => updateBrandKit('fontFamily', event.target.value)}
                  className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                >
                  {fontOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              {/* Logo Identity */}
              <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <FieldLabel icon={ImageIcon} title="Logo identity" helper="Logo mark and brand name" />
                <div className="grid gap-3 sm:grid-cols-[100px_1fr]">
                  <input
                    type="text"
                    maxLength={2}
                    value={brandKit.logoMark}
                    onChange={(event) => updateBrandKit('logoMark', event.target.value.toUpperCase())}
                    className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2.5 text-center text-lg font-semibold uppercase text-gray-900 dark:text-white outline-none"
                  />
                  <input
                    type="text"
                    value={brandKit.brandName}
                    onChange={(event) => updateBrandKit('brandName', event.target.value)}
                    placeholder="Brand name"
                    className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500"
                  />
                </div>
              </div>

              {/* Outro Templates */}
              <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <FieldLabel icon={Film} title="Outro templates" helper="End-card style" />
                <select
                  value={brandKit.outroTemplate}
                  onChange={(event) => updateBrandKit('outroTemplate', event.target.value)}
                  className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                >
                  {outroOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={saveBrandKit}
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition"
              >
                <Save className="h-4 w-4" />
                Save Brand Kit
              </button>
              <button
                type="button"
                onClick={() => setMessage('Brand kit ready to apply.')}
                className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 transition hover:bg-gray-50 dark:hover:bg-zinc-800"
              >
                Apply To Next Draft
              </button>
            </div>
          </div>

          {/* Settings Cards */}
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-xl bg-white dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-gray-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-lg font-semibold text-gray-900 dark:text-white">{card.title}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Manage default behavior.</div>
                  </div>
                </div>
                <div className="space-y-3">
                  {card.items.map(([key, title, description]) => (
                    <ToggleRow
                      key={key}
                      title={title}
                      description={description}
                      enabled={settingsState[key]}
                      onToggle={() => updateSetting(key)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar Preview */}
        <aside className="space-y-6">
          <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800 fade-in">
            <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Brand Kit Preview</div>
            <div
              className="mt-4 rounded-xl border border-gray-200 dark:border-zinc-800 p-4"
              style={{ background: '#f9fafb' }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg text-lg font-semibold text-white shadow-sm"
                  style={{ background: brandKit.primaryColor }}
                >
                  {brandKit.logoMark || 'C'}
                </div>
                <div>
                  <div className="text-base font-semibold text-gray-900 dark:text-white">{brandKit.brandName}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{brandKit.fontFamily}</div>
                </div>
              </div>
              <div className="mt-4 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
                <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Outro template</div>
                <div className="mt-1 text-sm font-medium text-gray-900 dark:text-white">{brandKit.outroTemplate}</div>
                <div className="mt-2 flex gap-2">
                  <span className="h-2.5 w-12 rounded-full" style={{ backgroundColor: brandKit.primaryColor }} />
                  <span className="h-2.5 w-12 rounded-full" style={{ backgroundColor: brandKit.accentColor }} />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Current Settings</div>
              <div className="mt-3 space-y-2">
                {Object.entries(settingsState).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5">
                    <div className="text-sm capitalize text-gray-700 dark:text-gray-300">{key.replace(/([A-Z])/g, ' $1')}</div>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ${value ? 'bg-green-500/10 text-green-500 dark:text-green-400' : 'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400'
                      }`}>
                      {value && <Check className="h-3 w-3" />}
                      {value ? 'On' : 'Off'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMessage('Settings profile prepared for export.')}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition"
            >
              <Download className="h-4 w-4" />
              Export Settings
            </button>
          </div>
        </aside>
      </section>
    </div>
  );
}
