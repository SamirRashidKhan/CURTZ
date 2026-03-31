import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  ChevronDown,
  Clapperboard,
  FolderOpen,
  Home,
  Menu,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  X,
  CalendarDays,
} from 'lucide-react';
import { useTheme } from './contexts/ThemeContext.jsx';
import { navItems, presets, starterProjects, videoLeaders, makeProject } from './dashboardData.js';
import DashboardOverview from './pages/DashboardOverview.jsx';
import CreateVideoPage from './pages/CreateVideoPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import PlannerPage from './pages/PlannerPage.jsx';
import MarketplacePage from './pages/MarketplacePage.jsx';

const pageIcons = {
  dashboard: Home,
  create: Clapperboard,
  marketplace: ShoppingBag,
  projects: FolderOpen,
  planner: CalendarDays,
  settings: Settings,
};

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  console.log('[ThemeToggle] Render - theme:', theme, 'isDark:', isDark);

  return (
    <button
      type="button"
      onClick={() => {
        console.log('[ThemeToggle] Button clicked!');
        toggleTheme();
      }}
      className="relative inline-flex h-7 w-12 items-center rounded-full bg-gray-300 dark:bg-gray-700 transition-colors duration-300"
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Toggle knob */}
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform duration-300 ${isDark ? 'translate-x-6 bg-yellow-400' : 'translate-x-0.5 bg-blue-500'
          }`}
      />
    </button>
  );
}

function Sidebar({ expanded, activeMenu, onNavigate }) {
  return (
    <>
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4">
        <div className={`flex items-center gap-3 ${expanded ? '' : 'justify-center'}`}>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-lg font-semibold text-white shadow-lg">
            C
          </div>
          {expanded && (
            <div>
              <div className="text-base font-semibold tracking-wider text-gray-900 dark:text-white">CUTZ</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">Studio</div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = pageIcons[item.id];
          const active = activeMenu === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-200 ${active
                  ? 'bg-blue-50 dark:bg-blue-900/20'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                } ${expanded ? '' : 'justify-center px-0'}`}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-md transition-all duration-200 ${active
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 group-hover:bg-gray-200 dark:group-hover:bg-gray-700'
                }`}>
                <Icon className="h-4 w-4" />
              </span>
              {expanded && (
                <span className={`text-sm font-medium ${active ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'}`}>
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Workspace Stats */}
      {expanded && (
        <div className="mt-6 px-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="mb-3 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
              <span>Workspace</span>
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="rounded-md bg-gray-50 dark:bg-gray-900/50 px-3 py-2.5">
              <div className="mb-2 flex gap-1.5">
                {Array.from({ length: 7 }).map((_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${index < 5
                        ? 'bg-gradient-to-r from-blue-400 to-blue-500'
                        : 'bg-gray-200 dark:bg-gray-700'
                      }`}
                  />
                ))}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">5 active creative blocks</div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Section */}
      <div className="mt-auto space-y-2 border-t border-gray-200 dark:border-gray-700 px-4 py-4">
        <button
          type="button"
          className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-gray-600 dark:text-gray-400 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-md bg-gray-100 dark:bg-gray-800 transition-colors group-hover:bg-gray-200 dark:group-hover:bg-gray-700">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-900" />
          </span>
          {expanded && <span className="text-sm font-medium">Notifications</span>}
        </button>

        <button
          type="button"
          className="group flex w-full items-center gap-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2.5 transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-orange-400 to-pink-500 font-semibold text-white shadow">
            S
          </div>
          {expanded && (
            <div className="text-left">
              <div className="text-sm font-medium text-gray-900 dark:text-white">Sameer Khan</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Creative lead</div>
            </div>
          )}
        </button>
      </div>
    </>
  );
}

export default function WorkspaceShell() {
  const { theme, toggleTheme } = useTheme();

  console.log('[WorkspaceShell] Render - theme:', theme);

  const getHashPage = () => {
    const page = window.location.hash.replace('#', '') || 'dashboard';
    return navItems.some((item) => item.id === page) ? page : 'dashboard';
  };

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileNav, setMobileNav] = useState(false);
  const [activeMenu, setActiveMenu] = useState(getHashPage());
  const [search, setSearch] = useState('');
  const [idea, setIdea] = useState(presets[0]);
  const [narrationScript, setNarrationScript] = useState('');
  const [narrationVoice, setNarrationVoice] = useState('cinematic');
  const [projects, setProjects] = useState(starterProjects);
  const [usage, setUsage] = useState(5);
  const [activeVideoId, setActiveVideoId] = useState(videoLeaders[0].id);
  const [message, setMessage] = useState('Prompt engine ready. Use the navigation to move between pages.');
  const [queue] = useState([
    { title: 'Campaign hero cut', status: 'Rendering frames', time: '04 min' },
    { title: 'Product ad revision', status: 'Waiting for review', time: '13 min' },
    { title: 'Launch teaser export', status: 'Preparing captions', time: '21 min' },
  ]);
  const [scheduledPosts, setScheduledPosts] = useState([
    { id: 'ig-1', title: 'Sunset travel reel', platform: 'instagram', date: '2026-03-30', time: '19:30', reminder: true },
    { id: 'yt-1', title: 'Weekly product recap', platform: 'youtube', date: '2026-03-31', time: '20:00', reminder: false },
  ]);
  const [templates, setTemplates] = useState([
    { id: 'template-launch', title: 'Luxury Launch Kit', category: 'Launch', price: '39', author: 'Studio Flow', featured: true, description: 'Premium product launch scenes with bold hooks.', prompt: 'Build a luxury product launch teaser.', gradient: theme === 'dark' ? '#1a1a2e' : '#dbeafe' },
    { id: 'template-travel', title: 'Cinematic Travel Pack', category: 'Travel', price: '29', author: 'Open Roads', featured: true, description: 'Destination storytelling templates.', prompt: 'Create a cinematic destination reel.', gradient: theme === 'dark' ? '#16213e' : '#bfdbfe' },
    { id: 'template-brand', title: 'Brand Story Social Pack', category: 'Brand', price: '24', author: 'Creator Labs', featured: false, description: 'Flexible social-first brand story layouts.', prompt: 'Create a clean brand story reel.', gradient: theme === 'dark' ? '#1a1a2e' : '#e0e7ff' },
  ]);
  const [settingsState, setSettingsState] = useState({
    emailReports: true,
    pushAlerts: true,
    autoSave: true,
    highQualityExports: true,
    teamApproval: false,
    watermarkPreview: true,
  });
  const [brandKit, setBrandKit] = useState({
    brandName: 'Cutz Studio',
    primaryColor: '#3b82f6',
    accentColor: '#8b5cf6',
    fontFamily: 'Inter',
    logoMark: 'C',
    outroTemplate: 'Cinematic End Slate',
  });
  const [monetization, setMonetization] = useState({
    currentTier: 'Pro',
    exportCredits: 8,
    payPerExportPrice: 6,
    monthlyRecurringRevenue: '$1.2K',
    templateRevenue: '$184',
    creatorRank: 'Top 12%',
  });

  useEffect(() => {
    const syncFromHash = () => setActiveMenu(getHashPage());
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    setTemplates(prev => prev.map(t => ({
      ...t,
      gradient: theme === 'dark'
        ? (t.id === 'template-launch' ? '#1a1a2e' : t.id === 'template-travel' ? '#16213e' : '#1a1a2e')
        : (t.id === 'template-launch' ? '#dbeafe' : t.id === 'template-travel' ? '#bfdbfe' : '#e0e7ff')
    })));
  }, [theme]);

  const activeView = navItems.find((item) => item.id === activeMenu) || navItems[0];
  const query = search.trim().toLowerCase();
  const shownProjects = projects.filter((project) => !query || `${project.title} ${project.tag} ${project.prompt}`.toLowerCase().includes(query));
  const filteredProjects = shownProjects.length ? shownProjects : projects;
  const videoMatches = videoLeaders.filter((video) => !query || video.title.toLowerCase().includes(query));
  const pinnedVideo = videoMatches.find((video) => video.id === activeVideoId) || videoMatches[0] || videoLeaders[0];
  const totalViews = projects.reduce((sum, project) => sum + project.views, 0).toLocaleString();
  const totalExports = projects.reduce((sum, project) => sum + project.exports, 0).toLocaleString();

  const smartMood = useMemo(() => {
    const text = idea.toLowerCase();
    if (text.includes('travel') || text.includes('beach') || text.includes('sunset')) return 'cinematic ambient';
    if (text.includes('startup') || text.includes('tech') || text.includes('product')) return 'modern electronic';
    if (text.includes('luxury') || text.includes('premium')) return 'elevated orchestral';
    return 'uplifting cinematic';
  }, [idea]);

  function navigateTo(menuId) {
    window.location.hash = menuId;
    setActiveMenu(menuId);
    setMobileNav(false);
    const item = navItems.find((nav) => nav.id === menuId);
    if (item) setMessage(`${item.label} page opened.`);
  }

  function generateVideo() {
    const prompt = idea.trim();
    if (!prompt) {
      setMessage('Add a prompt first.');
      return;
    }
    const nextProject = makeProject(prompt, projects.length);
    setProjects((current) => [nextProject, ...current]);
    setUsage((current) => Math.min(current + 1, 30));
    setActiveMenu('projects');
    window.location.hash = 'projects';
    setMessage(`"${nextProject.title}" was created.`);
  }

  function openProject(project) {
    setIdea(project.prompt);
    navigateTo('create');
    setMessage(`"${project.title}" loaded into Create.`);
  }

  function useTemplate(template) {
    setIdea(template.prompt);
    navigateTo('create');
    setMessage(`"${template.title}" loaded into Create.`);
  }

  function publishTemplate(template) {
    setTemplates((current) => [{ ...template, gradient: theme === 'dark' ? '#1a1a2e' : '#dbeafe' }, ...current]);
    setMessage(`"${template.title}" published to marketplace.`);
  }

  function updateProject(projectId, updates) {
    setProjects((current) =>
      current.map((project) => (project.id === projectId ? { ...project, ...updates } : project))
    );
  }

  function updateSetting(key) {
    setSettingsState((current) => {
      const next = { ...current, [key]: !current[key] };
      setMessage(`${key.replace(/([A-Z])/g, ' $1')} ${next[key] ? 'enabled' : 'disabled'}.`);
      return next;
    });
  }

  function updateBrandKit(key, value) {
    setBrandKit((current) => ({ ...current, [key]: value }));
  }

  function saveBrandKit() {
    setMessage(`${brandKit.brandName} brand kit saved.`);
  }

  function addScheduledPost(post) {
    setScheduledPosts((current) =>
      [...current, post].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    );
    setMessage(`${post.title} scheduled for ${post.date}.`);
  }

  function toggleReminder(postId) {
    setScheduledPosts((current) =>
      current.map((item) => {
        if (item.id !== postId) return item;
        const next = { ...item, reminder: !item.reminder };
        setMessage(`Reminder ${next.reminder ? 'enabled' : 'disabled'} for ${item.title}.`);
        return next;
      })
    );
  }

  function renderPage() {
    switch (activeMenu) {
      case 'create':
        return (
          <CreateVideoPage
            activeView={activeView}
            idea={idea}
            setIdea={setIdea}
            narrationScript={narrationScript}
            setNarrationScript={setNarrationScript}
            narrationVoice={narrationVoice}
            setNarrationVoice={setNarrationVoice}
            generateVideo={generateVideo}
            autoGenerateReel={() => generateVideo()}
            convertToShortReels={() => { }}
            autoMatchMusic={() => { }}
            autoCaptions={() => { }}
            generateVoiceOver={() => { }}
            autoScriptToVoice={() => { }}
            smartMood={smartMood}
            setMessage={setMessage}
            setActiveMenu={navigateTo}
            queue={queue}
          />
        );
      case 'projects':
        return (
          <ProjectsPage
            activeView={activeView}
            projects={projects}
            openProject={openProject}
            updateProject={updateProject}
            setMessage={setMessage}
          />
        );
      case 'marketplace':
        return (
          <MarketplacePage
            activeView={activeView}
            templates={templates}
            useTemplate={useTemplate}
            publishTemplate={publishTemplate}
            monetization={monetization}
            setMessage={setMessage}
          />
        );
      case 'planner':
        return (
          <PlannerPage
            activeView={activeView}
            scheduledPosts={scheduledPosts}
            addScheduledPost={addScheduledPost}
            toggleReminder={toggleReminder}
            setMessage={setMessage}
          />
        );
      case 'settings':
        return (
          <SettingsPage
            activeView={activeView}
            settingsState={settingsState}
            updateSetting={updateSetting}
            brandKit={brandKit}
            updateBrandKit={updateBrandKit}
            saveBrandKit={saveBrandKit}
            setMessage={setMessage}
          />
        );
      default:
        return (
          <DashboardOverview
            activeView={activeView}
            message={message}
            shownProjects={filteredProjects}
            usage={usage}
            totalViews={totalViews}
            totalExports={totalExports}
            pinnedVideo={pinnedVideo}
            videoMatches={videoMatches}
            presets={presets}
            idea={idea}
            setIdea={setIdea}
            setActiveMenu={navigateTo}
            setMessage={setMessage}
            generateVideo={generateVideo}
            openProject={openProject}
            useTemplate={useTemplate}
            setActiveVideoId={setActiveVideoId}
            monetization={monetization}
            selectSubscriptionTier={() => { }}
            buyExportCredits={() => { }}
          />
        );
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0D0D0D] transition-colors duration-300">
      {/* Mobile Nav Overlay */}
      {mobileNav && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden">
          <div className="flex h-full max-w-[280px] flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-end px-4 py-4">
              <button
                type="button"
                onClick={() => setMobileNav(false)}
                className="rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 text-gray-600 dark:text-gray-400 transition hover:bg-gray-100 dark:hover:bg-gray-700"
                aria-label="Close sidebar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <Sidebar expanded={true} activeMenu={activeMenu} onNavigate={navigateTo} />
          </div>
        </div>
      )}

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside
          className={`hidden bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 lg:flex lg:flex-col transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'
            }`}
        >
          <div className="flex items-center justify-end px-4 pt-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((value) => !value)}
              className="rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 text-gray-600 dark:text-gray-400 transition hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Toggle sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
          <Sidebar expanded={sidebarOpen} activeMenu={activeMenu} onNavigate={navigateTo} />
        </aside>

        {/* Main Content */}
        <main className="flex min-w-0 flex-1 flex-col">
          {/* Top Header */}
          <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setMobileNav(true)}
                  className="rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 text-gray-600 dark:text-gray-400 transition hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden"
                  aria-label="Open sidebar"
                >
                  <Menu className="h-4 w-4" />
                </button>
                <div className="relative min-w-0 flex-1 max-w-xl">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search projects, templates, or analytics..."
                    className="w-full rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 py-2.5 pl-11 pr-4 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  className="hidden rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-xs font-medium text-gray-600 dark:text-gray-400 transition hover:bg-gray-100 dark:hover:bg-gray-700 sm:inline-flex"
                >
                  {filteredProjects.length} results
                </button>
                <button
                  type="button"
                  className="relative rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 text-gray-600 dark:text-gray-400 transition hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-900" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('settings')}
                  className="rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 text-gray-600 dark:text-gray-400 transition hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Settings className="h-4 w-4" />
                </button>

                {/* Theme Toggle */}
                <ThemeToggle />

                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-orange-400 to-pink-500 font-semibold text-white shadow">
                    S
                  </span>
                  <ChevronDown className="hidden h-4 w-4 text-gray-400 sm:block" />
                </button>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">{renderPage()}</div>
          </div>
        </main>
      </div>
    </div>
  );
}
