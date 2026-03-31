import React from 'react';
import { ArrowRight, Captions, Clapperboard, FileText, Layers3, Mic2, Music4, Scissors, Sparkles, Volume2, Wand2 } from 'lucide-react';
import { presets } from '../dashboardData.js';

export default function CreateVideoPage({
  activeView,
  idea,
  setIdea,
  narrationScript,
  setNarrationScript,
  narrationVoice,
  setNarrationVoice,
  generateVideo,
  autoGenerateReel,
  convertToShortReels,
  autoMatchMusic,
  autoCaptions,
  generateVoiceOver,
  autoScriptToVoice,
  smartMood,
  setMessage,
  setActiveMenu,
  queue,
}) {
  const voiceStyles = [
    { id: 'calm', label: 'Calm', detail: 'Soft pacing for lifestyle and tutorials' },
    { id: 'energetic', label: 'Energetic', detail: 'Punchy delivery for promos' },
    { id: 'cinematic', label: 'Cinematic', detail: 'Trailer-like for travel and brand films' },
  ];

  const smartActions = [
    { title: 'Auto-generate reel', description: 'Create a first-cut reel from your prompt', icon: Sparkles, onClick: autoGenerateReel },
    { title: 'Convert to 3 short reels', description: 'Split into hook, highlight, and CTA edits', icon: Scissors, onClick: convertToShortReels },
    { title: 'Auto-match music', description: `Suggest a ${smartMood} audio direction`, icon: Music4, onClick: autoMatchMusic },
    { title: 'Auto captions', description: 'Prepare subtitle-safe captions', icon: Captions, onClick: autoCaptions },
    { title: 'AI voice-over', description: `Create a ${narrationVoice} narration pass`, icon: Mic2, onClick: generateVoiceOver },
  ];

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
            Composer ready
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">{activeView.title}</h1>
        <p className="mt-1.5 max-w-3xl text-sm text-gray-500 dark:text-gray-400">{activeView.subtitle}</p>
      </section>

      {/* Main Composer Section */}
      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="rounded-2xl bg-white dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-500 dark:text-blue-400">
                <Clapperboard className="h-3.5 w-3.5" />
                Prompt Composer
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
                Set your concept, style, and output
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Define the creative brief and push the request into production.
              </p>

              <div className="mt-5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <label className="mb-2 block text-xs font-medium text-gray-500 dark:text-gray-400">Creative prompt</label>
                <textarea
                  value={idea}
                  onChange={(event) => setIdea(event.target.value)}
                  rows={5}
                  placeholder="Describe the video you want to create..."
                  className="w-full resize-none rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
                />
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={generateVideo}
                    className="rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition"
                  >
                    Generate Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => setMessage('Storyboard layout opened.')}
                    className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 transition hover:bg-gray-50 dark:hover:bg-zinc-800"
                  >
                    Open Storyboard
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Info Cards */}
            <div className="space-y-3">
              <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 dark:text-blue-400">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Output preset</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">4K vertical social</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 dark:text-purple-400">
                    <Wand2 className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Style route</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Editorial minimal</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-500 dark:text-green-400">
                    <Layers3 className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Delivery path</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Draft → Review → Export</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Production Queue Sidebar */}
        <aside className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800 fade-in">
          <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Production Queue</div>
          <div className="mt-4 space-y-3">
            {queue.map((item) => (
              <div key={item.title} className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{item.title}</div>
                    <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{item.status}</div>
                  </div>
                  <span className="rounded-full border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">
                    {item.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      {/* AI Auto-Editing Section */}
      <section className="rounded-2xl bg-white dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Auto-Editing</h3>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Let the workspace handle repetitive editing work.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {smartActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.title}
                type="button"
                onClick={action.onClick}
                className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4 text-left transition hover:-translate-y-0.5 hover:border-blue-500/30 dark:hover:border-blue-500/30"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-900 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-zinc-800">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-gray-900 dark:text-white">{action.title}</h3>
                <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{action.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Voice & Narration Section */}
      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="rounded-2xl bg-white dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Voice & AI Narration</h3>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Generate voice-over and turn your prompt into narration.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_240px]">
            <div>
              <div className="mb-4 flex flex-wrap gap-3">
                {voiceStyles.map((voice) => {
                  const active = narrationVoice === voice.id;
                  return (
                    <button
                      key={voice.id}
                      type="button"
                      onClick={() => setNarrationVoice(voice.id)}
                      className={`flex-1 rounded-xl border px-4 py-3 text-left transition ${active
                          ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/10'
                          : 'border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 hover:bg-gray-100 dark:hover:bg-zinc-800'
                        }`}
                    >
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{voice.label}</div>
                      <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">{voice.detail}</div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <label className="mb-2 block text-xs font-medium text-gray-500 dark:text-gray-400">Narration script</label>
                <textarea
                  value={narrationScript}
                  onChange={(event) => setNarrationScript(event.target.value)}
                  rows={6}
                  placeholder="Write a script or let AI convert your prompt..."
                  className="w-full resize-none rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
                />
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={generateVoiceOver}
                    className="rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition"
                  >
                    Generate AI Voice-Over
                  </button>
                  <button
                    type="button"
                    onClick={autoScriptToVoice}
                    className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 transition hover:bg-gray-50 dark:hover:bg-zinc-800"
                  >
                    Auto Script to Voice
                  </button>
                </div>
              </div>
            </div>

            {/* Voice Info Cards */}
            <div className="space-y-3">
              <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 dark:text-blue-400">
                    <Mic2 className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Selected voice</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">{narrationVoice} delivery</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 dark:text-purple-400">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Auto script</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Prompt to narration</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-500 dark:text-green-400">
                    <Volume2 className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Narration output</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Queue for review</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Narration Toolkit Sidebar */}
        <aside className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800 fade-in">
          <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Narration Toolkit</div>
          <div className="mt-4 space-y-3">
            <button
              type="button"
              onClick={autoScriptToVoice}
              className="flex w-full items-start gap-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3 text-left transition hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-900 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-zinc-800">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Auto script from prompt</div>
                <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Turn brief into voice-ready script</div>
              </div>
            </button>

            <button
              type="button"
              onClick={generateVoiceOver}
              className="flex w-full items-start gap-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3 text-left transition hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-900 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-zinc-800">
                <Mic2 className="h-4 w-4" />
              </span>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Render voice-over</div>
                <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Send to production queue</div>
              </div>
            </button>

            <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3">
              <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Recommended pairing</div>
              <div className="mt-2 text-sm font-medium text-gray-900 dark:text-white capitalize">{narrationVoice} voice + {smartMood}</div>
              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Aligned narration and music for cohesive edits.
              </div>
            </div>
          </div>
        </aside>
      </section>

      {/* Presets & Tools Section */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Prompt Presets</h3>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Load a professional starting point.</p>
          </div>
          <div className="space-y-2">
            {presets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setIdea(preset);
                  setMessage('Preset loaded into composer.');
                }}
                className="flex w-full items-center justify-between gap-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-3 text-left transition hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <span className="text-sm text-gray-700 dark:text-gray-300">{preset}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gray-400 dark:text-gray-500" />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Creative Tools</h3>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Open a specialized workflow tool.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { id: 'templates', title: 'Templates', description: 'Reusable layouts' },
              { id: 'media', title: 'Media Library', description: 'Production assets' },
              { id: 'styles', title: 'Styles', description: 'Creative direction' },
            ].map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => {
                  if (tool.id === 'templates') {
                    setMessage('Template Marketplace opened.');
                    setActiveMenu('marketplace');
                    return;
                  }
                  setMessage(`${tool.title} prepared. Redirecting...`);
                  setActiveMenu('create');
                }}
                className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-4 text-left transition hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{tool.title}</div>
                <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">{tool.description}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
