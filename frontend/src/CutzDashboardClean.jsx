import React, { useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bell,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Clock3,
  Eye,
  FolderOpen,
  Gem,
  HelpCircle,
  Home,
  Image as ImageIcon,
  LayoutTemplate,
  Menu,
  Play,
  Search,
  Settings,
  Share2,
  Sparkles,
  Star,
  Wand2,
  X,
} from 'lucide-react';

const LIMIT = 30;

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, title: 'Welcome back, Sameer!', subtitle: 'Your AI workspace now looks and behaves like a polished creative dashboard.' },
  { id: 'create', label: 'Create Video', icon: Clapperboard, title: 'Create a new cinematic draft.', subtitle: 'Use a prompt, load a preset, and push a concept straight into your recent projects.' },
  { id: 'projects', label: 'My Projects', icon: FolderOpen, title: 'Your productions are ready.', subtitle: 'Search, reopen, and remix the strongest cuts without leaving the dashboard.' },
  { id: 'settings', label: 'Settings', icon: Settings, title: 'Tune your studio controls.', subtitle: 'Notifications, presets, and quick actions can all be extended from here.' },
];

const presets = [
  'Launch a premium sneaker drop with glossy neon captions and sharp beat cuts',
  'Turn a beach trip into a dreamy sunset travel reel with soft camera sweeps',
  'Create a clean product office promo with glass UI overlays and bold titles',
];

const featureCards = [
  { id: 'templates', title: 'Templates', icon: LayoutTemplate, prompt: 'Build a luxury product launch teaser with layered type and animated transitions.' },
  { id: 'media', title: 'Media Library', icon: ImageIcon, prompt: 'Generate a lifestyle campaign using city scenes, portrait shots, and floating labels.' },
  { id: 'styles', title: 'Styles', icon: Wand2, prompt: 'Create a cyber-luxe promo with moody gradients and cinematic lens flares.' },
];

const videoLeaders = [
  { id: 'summer', title: 'Summer Adventure', views: '93', likes: '690', duration: '1:14', rank: '#1', chart: [14, 19, 22, 26, 34, 42, 52], gradient: 'linear-gradient(135deg, #1a2348 0%, #4d71ff 45%, #8ddfff 100%)' },
  { id: 'startup', title: 'Tech Startup Promo', views: '30', likes: '420', duration: '0:59', rank: '#2', chart: [12, 16, 14, 22, 29, 31, 37], gradient: 'linear-gradient(135deg, #221b5a 0%, #805cff 50%, #dd8cff 100%)' },
  { id: 'nature', title: 'Nature Timelapse', views: '30', likes: '300', duration: '1:26', rank: '#3', chart: [10, 15, 21, 18, 27, 30, 35], gradient: 'linear-gradient(135deg, #103542 0%, #2ba29f 50%, #8fe3a1 100%)' },
];

const starterProjects = [
  { id: 'sunset', title: 'Sunset Beach Scene', tag: 'Travel Reel', duration: '1:50', views: 1102, likes: 30, exports: 14, status: 'Ready for Review', updated: 'Updated 2h ago', prompt: 'Create a golden-hour beach reel with smooth pans, cinematic captions, and a soft synth soundtrack.', gradient: 'linear-gradient(135deg, #ffcf7c 0%, #ff8b66 38%, #6f49ff 100%)' },
  { id: 'office', title: 'Creative Office Promo', tag: 'Brand Film', duration: '1:30', views: 1034, likes: 138, exports: 18, status: 'Approved', updated: 'Updated 5h ago', prompt: 'Make a bright office promo with product cutaways, confident titles, and clean editorial transitions.', gradient: 'linear-gradient(135deg, #87c5ff 0%, #6688ff 40%, #6f4aff 100%)' },
  { id: 'architecture', title: 'Modern Architecture', tag: 'Showcase', duration: '2:30', views: 1034, likes: 301, exports: 24, status: 'In Production', updated: 'Updated yesterday', prompt: 'Generate an architecture showcase with aerial reveals and polished motion graphics.', gradient: 'linear-gradient(135deg, #ffb0d2 0%, #ff8a77 42%, #8b63ff 100%)' },
  { id: 'travel', title: 'Travel Highlights', tag: 'Destination Reel', duration: '2:24', views: 990, likes: 124, exports: 24, status: 'Scheduled', updated: 'Updated 1d ago', prompt: 'Turn scenic footage into a wanderlust trailer with map pins and bold destination titles.', gradient: 'linear-gradient(135deg, #9fe7ff 0%, #5cb8ff 42%, #3c7dff 100%)' },
];

function makeProject(prompt, count) {
  const gradients = [
    'linear-gradient(135deg, #0f3457 0%, #3882ff 48%, #7fe7ff 100%)',
    'linear-gradient(135deg, #32135d 0%, #7d59ff 45%, #ff8ebc 100%)',
    'linear-gradient(135deg, #43321c 0%, #ff9968 45%, #ffd36a 100%)',
  ];
  const words = prompt.replace(/[^\w\s]/g, '').trim().split(/\s+/).slice(0, 3);
  const title = (words.length ? words : ['Fresh', 'Concept'])
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    id: `generated-${count + 1}`,
    title,
    tag: 'AI Draft',
    duration: '1:12',
    views: 0,
    likes: 0,
    exports: 0,
    status: 'Draft',
    updated: 'Just now',
    prompt,
    gradient: gradients[count % gradients.length],
  };
}

function chartPoints(values) {
  const max = Math.max(...values);
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 88 - (value / max) * 58;
      return `${x},${y}`;
    })
    .join(' ');
}

function MetricChip({ icon: Icon, value }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
      <Icon className="h-3.5 w-3.5 text-slate-400" />
      {value}
    </span>
  );
}

function ProjectCard({ project, onOpen, featured = false }) {
  return (
    <button type="button" onClick={() => onOpen(project)} className="group w-full text-left transition hover:-translate-y-0.5">
      <article className="glass-panel rounded-[22px] p-3.5">
        <div className="project-thumb relative mb-3 h-36 rounded-[18px]" style={{ background: project.gradient }}>
          <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/25 px-2.5 py-1 text-[11px] text-white">{project.tag}</div>
          <div className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[11px] text-white">{project.duration}</div>
          {featured ? <div className="absolute bottom-3 left-3 rounded-full border border-violet-300/25 bg-violet-500/20 px-2.5 py-1 text-[11px] text-violet-100">Featured</div> : null}
        </div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 className="text-sm font-semibold text-white sm:text-[15px]">{project.title}</h4>
            <p className="mt-1 line-clamp-2 text-xs text-slate-400">{project.prompt}</p>
          </div>
          <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-slate-300" />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-2.5 py-1 text-emerald-100">
            <BadgeCheck className="h-3.5 w-3.5" />
            {project.status}
          </span>
          <span>{project.updated}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <MetricChip icon={Eye} value={project.views.toLocaleString()} />
          <MetricChip icon={Star} value={project.likes.toLocaleString()} />
          <MetricChip icon={Share2} value={project.exports.toLocaleString()} />
        </div>
      </article>
    </button>
  );
}

function Sidebar({ expanded, activeMenu, onNavigate, onMessage }) {
  return (
    <>
      <div className="flex items-center justify-between px-4 py-5">
        <div className={`flex items-center gap-3 ${expanded ? '' : 'justify-center'}`}>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#66a7ff_0%,#7a5cff_52%,#d78dff_100%)] text-lg font-semibold text-white shadow-[0_12px_30px_rgba(112,92,255,0.35)]">C</div>
          {expanded ? <div><div className="text-lg font-semibold tracking-[0.22em] text-white">CUTZ</div><div className="text-[11px] uppercase tracking-[0.28em] text-slate-400">Studio</div></div> : null}
        </div>
      </div>

      <nav className="space-y-2 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeMenu === item.id;
          return (
            <button key={item.id} type="button" onClick={() => onNavigate(item.id)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${active ? 'bg-[linear-gradient(135deg,rgba(104,120,255,0.34),rgba(149,89,255,0.34))] text-white shadow-[0_14px_30px_rgba(92,72,255,0.24)]' : 'text-slate-300 hover:bg-white/5 hover:text-white'} ${expanded ? '' : 'justify-center px-0'}`}>
              <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${active ? 'bg-white/10' : 'bg-white/[0.04]'}`}>
                <Icon className="h-4.5 w-4.5" />
              </span>
              {expanded ? <span className="text-sm font-medium">{item.label}</span> : null}
            </button>
          );
        })}
      </nav>

      <div className="mt-6 px-4">
        <div className="soft-panel rounded-3xl p-4">
          <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-slate-400">
            <span>Workspace</span>
            <Sparkles className="h-4 w-4 text-violet-300" />
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2">
            <div className="mb-2 flex gap-1.5">{Array.from({ length: 7 }).map((_, index) => <span key={index} className={`h-1.5 flex-1 rounded-full ${index < 5 ? 'bg-violet-400/80' : 'bg-white/8'}`} />)}</div>
            <div className="text-[11px] text-slate-400">5 active creative blocks this week</div>
          </div>
        </div>
      </div>

      <div className="mt-auto space-y-3 border-t border-white/8 px-4 py-4">
        <button type="button" onClick={() => onMessage('Notifications panel opened.')} className={`flex w-full items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-slate-300 transition hover:bg-white/[0.07] ${expanded ? '' : 'justify-center px-0'}`}>
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.06]"><Bell className="h-4.5 w-4.5" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(103,209,255,0.9)]" /></span>
          {expanded ? <span className="text-sm">Notifications</span> : null}
        </button>

        <button type="button" onClick={() => onMessage('Profile quick menu is ready.')} className={`flex w-full items-center gap-3 rounded-2xl border border-violet-300/10 bg-white/[0.04] px-4 py-3 transition hover:bg-white/[0.08] ${expanded ? '' : 'justify-center px-0'}`}>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#ffb36b_0%,#ff6fa9_100%)] font-semibold text-slate-950">S</div>
          {expanded ? <div className="text-left"><div className="text-sm font-medium text-white">Sameer Khan</div><div className="text-xs text-slate-400">Creative lead</div></div> : null}
        </button>
      </div>
    </>
  );
}

export default function CutzDashboardClean() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileNav, setMobileNav] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [idea, setIdea] = useState(presets[0]);
  const [projects, setProjects] = useState(starterProjects);
  const [usage, setUsage] = useState(5);
  const [activeVideoId, setActiveVideoId] = useState(videoLeaders[0].id);
  const [message, setMessage] = useState('Prompt engine ready. Generate a new video or reopen a recent project.');

  const activeView = navItems.find((item) => item.id === activeMenu) || navItems[0];
  const query = search.trim().toLowerCase();
  const projectMatches = projects.filter((project) => !query || `${project.title} ${project.tag} ${project.prompt}`.toLowerCase().includes(query));
  const videoMatches = videoLeaders.filter((video) => !query || video.title.toLowerCase().includes(query));
  const shownProjects = projectMatches.length ? projectMatches : projects;
  const pinnedVideo = videoMatches.find((video) => video.id === activeVideoId) || videoMatches[0] || videoLeaders[0];
  const points = chartPoints(pinnedVideo.chart);
  const area = `0,92 ${points} 100,92`;
  const totalViews = projects.reduce((sum, project) => sum + project.views, 0).toLocaleString();
  const totalExports = projects.reduce((sum, project) => sum + project.exports, 0).toLocaleString();
  const heroHighlights = [
    { label: 'Projects', value: shownProjects.length },
    { label: 'Plan Used', value: `${usage}/${LIMIT}` },
    { label: 'Total Views', value: totalViews },
  ];
  const overviewCards = [
    { label: 'Output Rate', value: `${Math.round((usage / LIMIT) * 100)}%`, note: 'Plan utilization', icon: BarChart3 },
    { label: 'Turnaround', value: '02h 18m', note: 'Average render cycle', icon: Clock3 },
    { label: 'Review Status', value: '12 Active', note: 'Projects in motion', icon: BadgeCheck },
  ];

  function moveTo(menuId) {
    const item = navItems.find((nav) => nav.id === menuId);
    setActiveMenu(menuId);
    setMobileNav(false);
    if (item) setMessage(`${item.label} view loaded. Your current dashboard state is preserved.`);
  }

  function generateVideo() {
    const prompt = idea.trim();
    if (!prompt) {
      setMessage('Add a prompt first so the generator knows what to build.');
      return;
    }
    const nextProject = makeProject(prompt, projects.length);
    setProjects((current) => [nextProject, ...current]);
    setUsage((current) => Math.min(current + 1, LIMIT));
    setActiveMenu('create');
    setMessage(`"${nextProject.title}" was added to My Recent Projects and queued for generation.`);
  }

  function openProject(project) {
    setIdea(project.prompt);
    setActiveMenu('projects');
    setMessage(`"${project.title}" is loaded into the prompt composer for quick regeneration.`);
  }

  return (
    <div className="cosmos-shell">
      <div className="dashboard-shell">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-violet-700/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-56 w-[46rem] -translate-x-1/2 rounded-full bg-violet-500/14 blur-3xl" />
        </div>

        {mobileNav ? (
          <div className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden">
            <div className="flex h-full max-w-[310px] flex-col border-r border-white/8 bg-[linear-gradient(180deg,rgba(16,11,36,0.98),rgba(10,7,24,0.96))]">
              <div className="flex items-center justify-end px-4 py-4">
                <button type="button" onClick={() => setMobileNav(false)} className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Close sidebar">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <Sidebar expanded={true} activeMenu={activeMenu} onNavigate={moveTo} onMessage={setMessage} />
            </div>
          </div>
        ) : null}

        <div className="relative z-10 flex min-h-screen">
          <aside className={`hidden border-r border-white/8 bg-[linear-gradient(180deg,rgba(16,11,36,0.92),rgba(10,7,24,0.88))] lg:flex lg:flex-col ${sidebarOpen ? 'w-[260px]' : 'w-[108px]'} transition-all duration-300`}>
            <div className="flex items-center justify-end px-4 pt-4">
              <button type="button" onClick={() => setSidebarOpen((value) => !value)} className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white" aria-label="Toggle sidebar">
                <Menu className="h-4 w-4" />
              </button>
            </div>
            <Sidebar expanded={sidebarOpen} activeMenu={activeMenu} onNavigate={moveTo} onMessage={setMessage} />
          </aside>

          <main className="flex min-w-0 flex-1 flex-col">
            <header className="border-b border-white/8 bg-[linear-gradient(90deg,rgba(18,13,40,0.82),rgba(22,16,50,0.48),rgba(18,13,40,0.82))] px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                  <button type="button" onClick={() => setMobileNav(true)} className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden" aria-label="Open sidebar">
                    <Menu className="h-4 w-4" />
                  </button>
                  <div className="relative min-w-0 flex-1 max-w-2xl">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects, styles, or analytics" className="w-full rounded-full border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-violet-300/30 focus:bg-white/[0.06]" />
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  <button type="button" onClick={() => setMessage('Search is filtering projects and insights live.')} className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 sm:inline-flex">{shownProjects.length} results</button>
                  <button type="button" onClick={() => setMessage('Notifications synced.')} className="relative rounded-2xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Notifications"><Bell className="h-4 w-4" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(103,209,255,0.9)]" /></button>
                  <button type="button" onClick={() => setMessage('Settings shortcuts are ready.')} className="rounded-2xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Settings"><Settings className="h-4 w-4" /></button>
                  <button type="button" onClick={() => setMessage('Profile menu opened.')} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-sm text-slate-200 transition hover:bg-white/[0.08]"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#ffb36b_0%,#ff6fa9_100%)] font-semibold text-slate-950">S</span><ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" /></button>
                </div>
              </div>
            </header>

            <div className="scrollbar-hide flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
              <div className="space-y-6 pb-24 lg:pb-0">
                <section className="fade-in">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-violet-300/15 bg-violet-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-violet-100">{activeView.label}</span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-300"><span className="status-dot" />Live workspace</span>
                  </div>
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                    <div><h1 className="text-3xl text-white sm:text-4xl">{activeView.title}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400 sm:text-[15px]">{activeView.subtitle}</p></div>
                    <div className="glass-panel max-w-xl rounded-[24px] px-4 py-3 text-sm text-slate-300 sm:rounded-full sm:py-2" aria-live="polite">{message}</div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3 xl:hidden">
                    {heroHighlights.map((item) => (
                      <div key={item.label} className="glass-panel rounded-[22px] px-4 py-3">
                        <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">{item.label}</div>
                        <div className="mt-2 text-xl text-white">{item.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 hidden gap-4 xl:grid xl:grid-cols-3">
                    {overviewCards.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div key={item.label} className="glass-panel rounded-[24px] px-4 py-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">{item.label}</div>
                              <div className="mt-2 text-2xl text-white">{item.value}</div>
                              <div className="mt-1 text-sm text-slate-400">{item.note}</div>
                            </div>
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.05] text-violet-100">
                              <Icon className="h-5 w-5" />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                  <div className="glass-panel fade-in overflow-hidden rounded-[30px] p-5 sm:p-7">
                    <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                      <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-500/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-violet-100"><Sparkles className="h-3.5 w-3.5" />AI Video Generator</div>
                        <h2 className="text-3xl leading-tight text-white sm:text-[2.6rem]">Create polished campaign videos with a more structured workflow.</h2>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-[15px]">Use the prompt composer, monitored output cards, and pinned analytics to move from concept to review-ready assets without leaving the dashboard.</p>
                        <div className="mt-6 rounded-[26px] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                          <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-slate-400">Video prompt</label>
                          <input type="text" value={idea} onChange={(event) => setIdea(event.target.value)} placeholder="Enter your idea..." className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-300/25" />
                          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <button type="button" onClick={generateVideo} className="neon-button rounded-2xl px-5 py-3 text-sm font-medium text-white transition sm:min-w-[170px]">Generate Video</button>
                            <button type="button" onClick={() => setMessage('Storyboard mode activated.')} className="ghost-button rounded-2xl px-5 py-3 text-sm text-slate-200 transition hover:bg-white/[0.07] sm:min-w-[170px]">Open Storyboard</button>
                          </div>
                        </div>
                        <div className="mt-5 flex flex-wrap gap-2">{presets.map((preset) => <button key={preset} type="button" onClick={() => { setIdea(preset); setActiveMenu('create'); setMessage('Prompt preset loaded into the generator.'); }} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 transition hover:border-violet-300/25 hover:bg-violet-500/10 hover:text-white">{preset}</button>)}</div>
                      </div>

                      <div className="hero-stage relative min-h-[300px] lg:min-h-[360px]">
                        <div className="absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top,rgba(130,92,255,0.28),transparent_42%),radial-gradient(circle_at_bottom,rgba(103,209,255,0.18),transparent_38%),linear-gradient(180deg,rgba(18,12,40,0.88),rgba(12,9,26,0.92))]" />
                        <div className="neon-ring absolute -bottom-28 left-1/2 -translate-x-1/2 opacity-60" />
                        <div className="hero-visual-card hero-stack-top absolute left-4 right-12 top-5 rounded-[24px] p-4 float-slow">
                          <div className="mb-4 flex items-center justify-between">
                            <div><div className="text-xs uppercase tracking-[0.22em] text-slate-400">Render stack</div><div className="mt-1 text-sm font-medium text-white">Scene composition</div></div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300"><span className="status-dot" />Live</div>
                          </div>
                          <div className="grid grid-cols-[1.3fr_0.7fr] gap-3">
                            <div className="rounded-[22px] border border-white/10 bg-[linear-gradient(135deg,rgba(136,99,255,0.28),rgba(103,209,255,0.1))] p-4">
                              <div className="flex items-center gap-3 text-slate-200"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10"><Play className="h-5 w-5 fill-current" /></div><div><div className="text-sm font-medium">Motion Timeline</div><div className="text-xs text-slate-400">Auto-synced pacing</div></div></div>
                              <div className="mt-4 grid grid-cols-4 gap-2">{[52, 78, 46, 70].map((height, index) => <span key={`${height}-${index}`} className="rounded-full bg-[linear-gradient(180deg,rgba(164,130,255,0.95),rgba(99,210,255,0.65))]" style={{ height: `${height}px` }} />)}</div>
                            </div>
                            <div className="space-y-3">
                              <div className="rounded-[20px] border border-white/10 bg-white/[0.05] p-3"><div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Theme</div><div className="mt-2 text-sm text-white">Neon Luxe</div></div>
                              <div className="rounded-[20px] border border-white/10 bg-white/[0.05] p-3"><div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Output</div><div className="mt-2 text-sm text-white">4K Vertical</div></div>
                            </div>
                          </div>
                        </div>
                        <div className="hero-visual-card hero-stack-bottom absolute bottom-6 left-7 right-8 rounded-[28px] p-5">
                          <div className="mini-grid absolute inset-0 rounded-[28px]" />
                          <div className="relative">
                            <div className="mb-5 flex items-center justify-between"><div><div className="text-xs uppercase tracking-[0.22em] text-slate-400">Visual preview</div><div className="mt-1 text-base text-white">Cloud city opener</div></div><div className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] text-slate-300">FX + Captions</div></div>
                            <div className="relative h-32 overflow-hidden rounded-[24px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.24),transparent_28%),linear-gradient(135deg,#372160_0%,#5c58ff_42%,#88dfff_100%)]">
                              <div className="absolute left-8 top-8 h-11 w-16 rounded-t-full bg-white/85 blur-[1px]" />
                              <div className="absolute left-20 top-10 h-8 w-12 rounded-full bg-white/70 blur-[1px]" />
                              <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white"><div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur"><Clapperboard className="h-4.5 w-4.5" /></div><div className="text-sm font-medium">AI shot sequencing ready</div></div>
                            </div>
                          </div>
                        </div>
                        <div className="hero-visual-card hero-boost absolute right-0 top-1/3 w-24 rounded-[22px] p-3 text-center"><div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Boost</div><div className="mt-2 text-2xl text-white">+32%</div><div className="mt-1 text-[11px] text-slate-400">watch time</div></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <aside className="glass-panel fade-in rounded-[26px] p-5">
                      <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Usage Statistics</div>
                      <div className="mt-4 flex items-end justify-between gap-4">
                        <div><div className="text-4xl text-white">{usage}<span className="ml-2 text-sm text-slate-400">out of {LIMIT}</span></div><p className="mt-2 text-sm text-slate-400">Videos created in your monthly studio plan</p></div>
                        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-right"><div className="text-xs uppercase tracking-[0.2em] text-slate-400">Capacity</div><div className="mt-1 text-lg text-white">{Math.round((usage / LIMIT) * 100)}%</div></div>
                      </div>
                      <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-[linear-gradient(135deg,#8b5cf6_0%,#6888ff_55%,#63d2ff_100%)]" style={{ width: `${Math.max((usage / LIMIT) * 100, 8)}%` }} /></div>
                      <div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3"><div className="text-xs uppercase tracking-[0.2em] text-slate-400">Views</div><div className="mt-2 text-xl text-white">{totalViews}</div></div><div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3"><div className="text-xs uppercase tracking-[0.2em] text-slate-400">Exports</div><div className="mt-2 text-xl text-white">{totalExports}</div></div></div>
                      <div className="mt-4 rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Render Queue</div>
                            <div className="mt-1 text-lg text-white">4 Active Jobs</div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-2.5 py-1 text-[11px] text-emerald-100">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            Stable
                          </span>
                        </div>
                      </div>
                    </aside>

                    <aside className="glass-panel fade-in rounded-[26px] p-5">
                      <div className="mb-4 flex items-center justify-between"><div><div className="text-xs uppercase tracking-[0.24em] text-slate-400">Project Insights</div><div className="mt-1 text-lg text-white">Views</div></div><div className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-slate-300">{pinnedVideo.title}</div></div>
                      <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                        <svg viewBox="0 0 100 92" className="h-32 w-full overflow-visible">
                          <defs><linearGradient id="chartStroke" x1="0%" x2="100%" y1="0%" y2="0%"><stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#63d2ff" /></linearGradient></defs>
                          <polygon points={area} fill="rgba(117,92,246,0.18)" />
                          <polyline fill="none" points={points} stroke="url(#chartStroke)" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="mt-2 grid grid-cols-7 text-[11px] text-slate-500">{['1', '2', '3', '4', '5', '6', '7'].map((item) => <span key={item} className="text-center">{item}</span>)}</div>
                      </div>
                    </aside>
                  </div>
                </section>

                <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                  <div className="fade-in">
                    <div className="mb-4 flex items-center justify-between gap-3"><div><h3 className="text-2xl text-white">My Recent Projects</h3><p className="mt-1 text-sm text-slate-400">Search, reopen, and repurpose the strongest cuts from your workspace.</p></div><button type="button" onClick={() => setMessage('All projects are available from the projects tab and search.')} className="inline-flex items-center gap-2 text-sm text-violet-200 transition hover:text-white">View All<ChevronRight className="h-4 w-4" /></button></div>
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{shownProjects.slice(0, 3).map((project, index) => <ProjectCard key={project.id} project={project} onOpen={openProject} featured={index === 0} />)}</div>
                  </div>

                  <aside className="glass-panel fade-in rounded-[26px] p-5">
                    <div className="mb-4 flex items-center justify-between"><div><div className="text-xs uppercase tracking-[0.24em] text-slate-400">Top Performing Videos</div><div className="mt-1 text-lg text-white">Current leaders</div></div><div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">{videoMatches.length}</div></div>
                    <div className="space-y-3">
                      {videoMatches.map((video) => {
                        const active = video.id === pinnedVideo.id;
                        return (
                          <button key={video.id} type="button" onClick={() => { setActiveVideoId(video.id); setMessage(`${video.title} is now pinned in Project Insights.`); }} className={`flex w-full items-center gap-3 rounded-[22px] border px-3 py-3 text-left transition ${active ? 'border-violet-300/25 bg-violet-500/10' : 'border-white/8 bg-white/[0.03] hover:bg-white/[0.05]'}`}>
                            <div className="h-14 w-14 shrink-0 rounded-[16px]" style={{ background: video.gradient }} />
                            <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium text-white">{video.title}</div><div className="mt-1 flex flex-wrap gap-2 text-[11px] text-slate-400"><span>{video.views} views</span><span>{video.likes} likes</span><span>{video.duration}</span></div></div>
                            <div className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300">{video.rank}</div>
                          </button>
                        );
                      })}
                    </div>
                    <button type="button" onClick={() => setMessage('Analytics focus mode is active.')} className="neon-button mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-white transition">View Analytics<ArrowUpRight className="h-4 w-4" /></button>
                  </aside>
                </section>

                <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_220px]">
                  <div className="fade-in">
                    <div className="mb-4 flex items-center justify-between gap-3"><div><h3 className="text-2xl text-white">Features</h3><p className="mt-1 text-sm text-slate-400">Quick entry points for templates, media, and styles.</p></div><button type="button" onClick={() => setMessage('Feature shortcuts are ready.')} className="inline-flex items-center gap-2 text-sm text-violet-200 transition hover:text-white">View All<ChevronRight className="h-4 w-4" /></button></div>
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {featureCards.map((feature) => {
                        const Icon = feature.icon;
                        return (
                          <button key={feature.id} type="button" onClick={() => { setIdea(feature.prompt); setActiveMenu('create'); setMessage(`${feature.title} preset loaded into the generator.`); }} className="glass-panel rounded-[24px] p-5 text-left transition hover:-translate-y-0.5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(139,92,246,0.32),rgba(99,210,255,0.16))] text-violet-100"><Icon className="h-5 w-5" /></div>
                            <h4 className="mt-4 text-lg text-white">{feature.title}</h4>
                            <p className="mt-2 text-sm leading-6 text-slate-400">Preload a matching creative direction and keep the dashboard flow fast.</p>
                            <div className="mt-4 inline-flex items-center gap-2 text-sm text-violet-100">Open<ChevronRight className="h-4 w-4" /></div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <aside className="glass-panel fade-in rounded-[26px] p-5">
                    <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Team Activity</div>
                    <div className="mt-4 text-3xl text-white">5.6K</div>
                    <p className="mt-2 text-sm text-slate-400">Audience reached from active campaigns and reviewed edits this month.</p>
                    <div className="mt-4 flex items-center gap-2">{[1, 2, 3, 4, 5].map((item) => <div key={item} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[linear-gradient(135deg,#6f86ff_0%,#c787ff_100%)] text-xs font-medium text-white">{item}</div>)}</div>
                    <div className="mt-4 rounded-[20px] border border-white/10 bg-white/[0.03] px-3 py-3">
                      <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Latest note</div>
                      <div className="mt-2 text-sm text-slate-200">Three projects were approved for delivery today.</div>
                    </div>
                    <button type="button" onClick={() => setMessage('Team activity summary opened.')} className="mt-5 inline-flex items-center gap-2 text-sm text-violet-100 transition hover:text-white">View Summary<ChevronRight className="h-4 w-4" /></button>
                  </aside>
                </section>

                <section className="fade-in">
                  <div className="mb-4 flex items-center justify-between gap-3"><div><h3 className="text-2xl text-white">My Recent Projects</h3><p className="mt-1 text-sm text-slate-400">Continue from the latest drafts or isolate a specific campaign with search.</p></div><button type="button" onClick={() => setMessage('The second project rail mirrors your latest drafts for faster browsing.')} className="inline-flex items-center gap-2 text-sm text-violet-200 transition hover:text-white">View All<ChevronRight className="h-4 w-4" /></button></div>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{shownProjects.slice(0, 4).map((project) => <ProjectCard key={`bottom-${project.id}`} project={project} onOpen={openProject} />)}</div>
                </section>

                <section className="grid gap-6 xl:grid-cols-2">
                  <div className="glass-panel fade-in rounded-[28px] p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[22px] bg-[linear-gradient(135deg,rgba(139,92,246,0.36),rgba(99,210,255,0.18))] text-violet-100"><HelpCircle className="h-6 w-6" /></div>
                      <div><h3 className="text-2xl text-white">Help Center</h3><p className="mt-2 text-sm leading-6 text-slate-400">Visit the FAQ, open a support thread, or review prompt tips before your next export.</p></div>
                    </div>
                    <button type="button" onClick={() => setMessage('Support shortcuts are ready.')} className="neon-button mt-6 rounded-2xl px-5 py-3 text-sm font-medium text-white transition">Get Help</button>
                  </div>

                  <div className="glass-panel fade-in rounded-[28px] p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[22px] bg-[linear-gradient(135deg,rgba(111,210,255,0.28),rgba(139,92,246,0.18))] text-sky-100"><Gem className="h-6 w-6" /></div>
                      <div>
                        <h3 className="text-2xl text-white">Upgrade Plan</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">Need more renders? Expand your monthly output and unlock more presets and faster support.</p>
                        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300"><span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">More videos per month</span><span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">Priority support</span><span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">Advanced styles</span></div>
                      </div>
                    </div>
                    <button type="button" onClick={() => setMessage('Upgrade flow prepared.')} className="neon-button mt-6 rounded-2xl px-5 py-3 text-sm font-medium text-white transition">Upgrade</button>
                  </div>
                </section>

                <footer className="border-t border-white/8 pt-6 text-center text-xs text-slate-500">
                  <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                    <span>&copy; 2026 CUTZ. All rights reserved.</span>
                    <button type="button" onClick={() => setMessage('Terms panel placeholder opened.')} className="transition hover:text-slate-300">Terms</button>
                    <button type="button" onClick={() => setMessage('Privacy panel placeholder opened.')} className="transition hover:text-slate-300">Privacy</button>
                    <button type="button" onClick={() => setMessage('Support panel placeholder opened.')} className="transition hover:text-slate-300">Support</button>
                  </div>
                </footer>
              </div>
            </div>

            <nav className="mobile-dock lg:hidden">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeMenu === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => moveTo(item.id)}
                    className={`mobile-dock__item ${active ? 'mobile-dock__item--active' : ''}`}
                    aria-label={item.label}
                  >
                    <Icon className="h-4.5 w-4.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </main>
        </div>
      </div>
    </div>
  );
}
