import React from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  Clock3,
  Clapperboard,
  Lightbulb,
  Play,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { aiInsights, bestPerformingNiche, chartPoints, growthTips, LIMIT } from '../dashboardData.js';

export default function DashboardOverview({
  activeView,
  message,
  shownProjects,
  usage,
  totalViews,
  totalExports,
  pinnedVideo,
  presets,
  idea,
  setIdea,
  setActiveMenu,
  setMessage,
  generateVideo,
  openProject,
}) {
  const points = chartPoints(pinnedVideo.chart);
  const area = `0,92 ${points} 100,92`;
  const [lastPointX, lastPointY] = points.split(' ').at(-1)?.split(',').map(Number) ?? [0, 0];

  const overviewCards = [
    { label: 'Total Projects', value: shownProjects.length, note: 'Active productions', icon: Clapperboard, color: 'blue' },
    { label: 'Plan Usage', value: `${usage}/${LIMIT}`, note: 'Videos this month', icon: BarChart3, color: 'purple' },
    { label: 'Total Views', value: totalViews, note: 'Across all videos', icon: TrendingUp, color: 'green' },
    { label: 'Total Exports', value: totalExports, note: 'Final deliveries', icon: BadgeCheck, color: 'orange' },
  ];

  const retentionSeries = [100, 92, 84, 77, 69, 61, 56, 50, 45, 39];
  const retentionPoints = chartPoints(retentionSeries);
  const retentionArea = `0,92 ${retentionPoints} 100,92`;
  const [retentionPointX, retentionPointY] = retentionPoints.split(' ').at(-1)?.split(',').map(Number) ?? [0, 0];

  const analyticsMetrics = [
    { label: 'Watch Time', value: '18.4h', note: 'Last 7 days', icon: Clock3 },
    { label: 'CTR', value: '4.8%', note: 'Thumbnail to play', icon: TrendingUp },
    { label: 'Engagement', value: '12.6%', note: 'Likes, saves, shares', icon: BadgeCheck },
    { label: 'Avg. Duration', value: '42s', note: 'Across recent reels', icon: BarChart3 },
  ];

  const colorClasses = {
    blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400' },
    purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-600 dark:text-purple-400' },
    green: { bg: 'bg-green-50 dark:bg-green-900/20', text: 'text-green-600 dark:text-green-400' },
    orange: { bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-600 dark:text-orange-400' },
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <section className="fade-in">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                {activeView.label}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 dark:bg-green-900/20 px-2.5 py-1 text-xs font-medium text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800">
                <span className="status-dot" />
                Live
              </span>
            </div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">{activeView.title}</h1>
            <p className="mt-1.5 max-w-3xl text-sm text-gray-600 dark:text-gray-400">{activeView.subtitle}</p>
          </div>
          <div className="rounded-full bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 shadow-sm">
            {message}
          </div>
        </div>

        {/* Mobile Stats */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:hidden">
          {overviewCards.map((item) => {
            const Icon = item.icon;
            const colors = colorClasses[item.color];
            return (
              <div key={item.label} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-gray-500 dark:text-gray-400">{item.label}</div>
                    <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">{item.value}</div>
                  </div>
                  <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${colors.bg} ${colors.text}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Stats */}
        <div className="mt-4 hidden grid-cols-4 gap-4 xl:grid">
          {overviewCards.map((item) => {
            const Icon = item.icon;
            const colors = colorClasses[item.color];
            return (
              <div key={item.label} className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs font-medium text-gray-500 dark:text-gray-400">{item.label}</div>
                    <div className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white">{item.value}</div>
                    <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{item.note}</div>
                  </div>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${colors.bg} ${colors.text}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Video Generator Section */}
      <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm fade-in">
          <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 dark:bg-blue-900/20 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                <Sparkles className="h-3.5 w-3.5" />
                AI Video Generator
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
                Create polished videos with AI
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Turn your ideas into professional videos with our AI-powered generator.
              </p>

              <div className="mt-5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-4">
                <label className="mb-2 block text-xs font-medium text-gray-500 dark:text-gray-400">Video prompt</label>
                <input
                  type="text"
                  value={idea}
                  onChange={(event) => setIdea(event.target.value)}
                  placeholder="Describe the video you want to create..."
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={generateVideo}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                  >
                    Generate Video
                  </button>
                  <button
                    type="button"
                    onClick={() => setMessage('Storyboard mode activated.')}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Open Storyboard
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setIdea(preset);
                      setActiveMenu('create');
                      setMessage('Preset loaded into generator.');
                    }}
                    className="rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1.5 text-xs text-gray-600 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Preview */}
            <div className="relative mt-6 lg:mt-0">
              <div className="relative min-h-[280px] rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-4">
                {/* Top Card */}
                <div className="absolute left-4 right-4 top-4 z-20 bg-white dark:bg-gray-800 rounded-xl p-3 border border-gray-200 dark:border-gray-700 shadow-sm float-slow">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Render stack</div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">Scene composition</div>
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-green-50 dark:bg-green-900/20 px-2 py-0.5 text-xs font-medium text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800">
                      <span className="status-dot" />
                      Live
                    </div>
                  </div>
                  <div className="grid grid-cols-[1.3fr_0.7fr] gap-2">
                    <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-2.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                          <Play className="h-3.5 w-3.5 fill-current" />
                        </div>
                        <div>
                          <div className="text-xs font-medium text-gray-900 dark:text-white">Motion Timeline</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">Auto-synced</div>
                        </div>
                      </div>
                      <div className="mt-2 grid grid-cols-4 gap-1">
                        {[52, 78, 46, 70].map((height, index) => (
                          <span key={index} className="rounded-full bg-gradient-to-t from-blue-500 to-blue-400" style={{ height: `${height / 3}px` }} />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-2">
                        <div className="text-xs text-gray-500 dark:text-gray-400">Theme</div>
                        <div className="text-xs font-medium text-gray-900 dark:text-white">Glass Pulse</div>
                      </div>
                      <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-2">
                        <div className="text-xs text-gray-500 dark:text-gray-400">Output</div>
                        <div className="text-xs font-medium text-gray-900 dark:text-white">4K Vertical</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Card */}
                <div className="absolute left-4 right-4 bottom-4 z-10 bg-white dark:bg-gray-800 rounded-xl p-3 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Visual preview</div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">Cloud city opener</div>
                    </div>
                    <div className="rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">FX + Captions</div>
                  </div>
                  <div className="relative h-24 overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-blue-50 dark:from-blue-900/20 to-purple-50 dark:to-purple-900/20">
                    <div className="absolute left-4 top-4 h-8 w-10 rounded-t-full bg-white/20 blur-sm" />
                    <div className="absolute bottom-2 left-2 flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                        <Clapperboard className="h-3.5 w-3.5" />
                      </div>
                      <div className="text-xs font-medium text-gray-900 dark:text-white">AI sequencing ready</div>
                    </div>
                  </div>
                </div>

                {/* Boost Badge */}
                <div className="absolute -right-2 top-24 z-30 w-16 bg-white dark:bg-gray-800 rounded-lg p-2 text-center border border-gray-200 dark:border-gray-700 shadow-sm">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Boost</div>
                  <div className="text-lg font-semibold text-green-600 dark:text-green-400">+32%</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">watch time</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Usage Stats Sidebar */}
        <div className="space-y-4">
          <aside className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm fade-in">
            <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Usage Statistics</div>
            <div className="mt-3 flex items-end justify-between gap-3">
              <div>
                <div className="text-3xl font-semibold text-gray-900 dark:text-white">
                  {usage}
                  <span className="ml-1 text-sm font-normal text-gray-500 dark:text-gray-400">/ {LIMIT}</span>
                </div>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">Videos created</p>
              </div>
              <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 px-2.5 py-1.5 text-right">
                <div className="text-xs text-gray-500 dark:text-gray-400">Capacity</div>
                <div className="text-base font-medium text-gray-900 dark:text-white">{Math.round((usage / LIMIT) * 100)}%</div>
              </div>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                style={{ width: `${Math.max((usage / LIMIT) * 100, 8)}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-2.5">
                <div className="text-xs text-gray-500 dark:text-gray-400">Views</div>
                <div className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">{totalViews}</div>
              </div>
              <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-2.5">
                <div className="text-xs text-gray-500 dark:text-gray-400">Exports</div>
                <div className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">{totalExports}</div>
              </div>
            </div>
          </aside>

          <aside className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm fade-in">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Project Insights</div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Views</div>
              </div>
              <div className="rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">{pinnedVideo.title}</div>
            </div>
            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-3">
              <svg viewBox="0 0 100 92" className="h-24 w-full overflow-visible">
                <defs>
                  <linearGradient id="chartStroke" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <polygon points={area} fill="rgba(59,130,246,0.1)" />
                <polyline fill="none" points={points} stroke="url(#chartStroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={lastPointX} cy={lastPointY} r="2.5" fill="#3B82F6" />
                <circle cx={lastPointX} cy={lastPointY} r="5" fill="rgba(59,130,246,0.15)" />
              </svg>
              <div className="mt-1 grid grid-cols-7 text-xs text-gray-500 dark:text-gray-400">
                {['1', '2', '3', '4', '5', '6', '7'].map((item) => (
                  <span key={item} className="text-center">{item}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* AI Insights Section */}
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm fade-in">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Insights</h3>
            <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">Performance recommendations from your workspace patterns.</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveMenu('create')}
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            Use in Create
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {aiInsights.map((insight) => (
            <article key={insight.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                  <BrainCircuit className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-900/20 px-2.5 py-1 text-xs font-medium text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Actionable
                </span>
              </div>
              <h4 className="mt-3 text-sm font-semibold text-gray-900 dark:text-white">{insight.title}</h4>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{insight.detail}</p>
              <div className="mt-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 px-3 py-2.5 text-sm text-gray-900 dark:text-white">
                {insight.action}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Analytics Section */}
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm fade-in">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Advanced Analytics</h3>
          <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">Track retention, watch time, CTR, and engagement quality.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Audience Retention</div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Average viewer drop-off</div>
              </div>
              <span className="rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-400">
                39% at finish
              </span>
            </div>
            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
              <svg viewBox="0 0 100 92" className="h-32 w-full overflow-visible">
                <defs>
                  <linearGradient id="retentionStroke" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <polygon points={retentionArea} fill="rgba(59,130,246,0.08)" />
                <polyline fill="none" points={retentionPoints} stroke="url(#retentionStroke)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={retentionPointX} cy={retentionPointY} r="2.5" fill="#8B5CF6" />
                <circle cx={retentionPointX} cy={retentionPointY} r="5" fill="rgba(139,92,246,0.12)" />
              </svg>
              <div className="mt-2 grid grid-cols-5 text-xs text-gray-500 dark:text-gray-400">
                {['0s', '15s', '30s', '45s', '60s'].map((item) => (
                  <span key={item} className="text-center">{item}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {analyticsMetrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div key={metric.label} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-medium text-gray-500 dark:text-gray-400">{metric.label}</div>
                      <div className="mt-1.5 text-2xl font-semibold text-gray-900 dark:text-white">{metric.value}</div>
                      <div className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">{metric.note}</div>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Growth Tips Section */}
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm fade-in">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Growth & Strategy</h3>
            <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">Turn performance patterns into sharper positioning.</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveMenu('create')}
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            Open Create
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {growthTips.map((tip) => (
            <article key={tip.id} className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{tip.headline}</h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{tip.detail}</p>
                  <div className="mt-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 px-3 py-2.5 text-sm text-gray-900 dark:text-white">
                    {tip.action}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Best Performing Niche */}
      <section className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm fade-in">
        <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 p-6">
          <div className="relative grid gap-4 lg:grid-cols-[1fr_280px]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-white backdrop-blur-sm bg-white/20 border border-white/30">
                <TrendingUp className="h-3.5 w-3.5" />
                {bestPerformingNiche.niche}
              </div>
              <h3 className="mt-3 text-xl font-semibold text-white">{bestPerformingNiche.stat}</h3>
              <p className="mt-2 text-sm text-blue-100">{bestPerformingNiche.detail}</p>
              <p className="mt-2 text-sm text-blue-100">{bestPerformingNiche.recommendation}</p>
            </div>
            <div className="rounded-xl bg-white/15 p-4 backdrop-blur-sm border border-white/30">
              <div className="text-xs font-medium text-blue-100">Recommended Action</div>
              <div className="mt-2 text-sm font-medium text-white">Double down on premium travel reels with voice-over.</div>
              <button
                type="button"
                onClick={() => {
                  setIdea('Create a cinematic travel reel under 60 seconds with voice-over.');
                  setActiveMenu('create');
                  setMessage('Recommendation loaded into Create.');
                }}
                className="mt-3 w-full rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors"
              >
                Generate From Insights
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
