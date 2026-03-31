import React, { useState } from 'react';
import { Menu, Search, Bell, Settings, ChevronRight, MoreVertical, TrendingUp, Play } from 'lucide-react';

export default function CutzDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const videoProjects = [
    { id: 1, title: 'Sunset Beach Scene', duration: '1:30', views: 1102, likes: 0.3, shares: 14, image: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' },
    { id: 2, title: 'Creative Office Promo', duration: '1:30', views: 1034, likes: 130, shares: 1, image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 3, title: 'Modern Architecture', duration: '2:30', views: 1034, likes: 301, shares: 2, image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 4, title: 'Travel Highlights', duration: '2:24', views: 990, likes: 24, shares: 0, image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  ];

  const topVideos = [
    { title: 'Summer Adventure', views: 93, likes: 690, shares: 14 },
    { title: 'Tech Startup Promo', views: 30, likes: 420, shares: 9 },
    { title: 'Nature Timelapse', views: 30, likes: 300, shares: 24 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-hidden">
      {/* Atmospheric background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-full h-64 bg-gradient-to-t from-purple-900/30 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-56' : 'w-20'} bg-gradient-to-b from-slate-900/80 to-purple-950/80 backdrop-blur-xl border-r border-purple-500/20 flex flex-col transition-all duration-300 overflow-y-auto`}>
          {/* Logo */}
          <div className="p-4 flex items-center justify-between">
            <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center w-full'}`}>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg flex items-center justify-center font-bold text-lg">C</div>
              {sidebarOpen && <span className="font-bold text-lg">CUTZ</span>}
            </div>
            {sidebarOpen && <Menu className="w-5 h-5 cursor-pointer opacity-60 hover:opacity-100" onClick={() => setSidebarOpen(false)} />}
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 space-y-2 mt-8">
            {[
              { id: 'dashboard', icon: '⌂', label: 'Dashboard', emoji: '📊' },
              { id: 'create', icon: '◻', label: 'Create Video', emoji: '🎬' },
              { id: 'projects', icon: '📁', label: 'My Projects', emoji: '📂' },
              { id: 'settings', icon: '⚙', label: 'Settings', emoji: '⚙️' },
            ].map(item => (
              <div
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all ${
                  activeMenu === item.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30'
                    : 'text-gray-300 hover:bg-purple-500/20'
                } ${!sidebarOpen && 'justify-center'}`}
              >
                <span className="text-lg">{item.emoji}</span>
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </div>
            ))}
          </nav>

          {/* Bottom items */}
          <div className="p-4 space-y-4 border-t border-purple-500/20">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-purple-500/20 cursor-pointer transition-all">
              <span className="text-lg">🔔</span>
              {sidebarOpen && <span className="text-sm">Notifications</span>}
            </div>
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-purple-500/30 hover:bg-purple-500/10 cursor-pointer transition-all">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-600 rounded-full flex items-center justify-center font-bold">S</div>
              {sidebarOpen && <span className="text-sm font-medium">Sameer Khan</span>}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Bar */}
          <div className="h-16 bg-gradient-to-r from-slate-900/50 to-purple-900/50 backdrop-blur-xl border-b border-purple-500/20 flex items-center justify-between px-8">
            <div className="flex items-center gap-6 flex-1">
              <Menu className="w-5 h-5 cursor-pointer lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)} />
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full pl-10 pr-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500/60 text-sm text-gray-300 placeholder-gray-500"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 cursor-pointer opacity-60 hover:opacity-100 transition" />
              <Settings className="w-5 h-5 cursor-pointer opacity-60 hover:opacity-100 transition" />
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-600 rounded-full flex items-center justify-center font-bold cursor-pointer">S</div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            <div className="p-8 space-y-8">
              {/* Welcome Section */}
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Welcome back, Sameer!</h1>
                  <p className="text-gray-400">Create amazing videos with AI</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-8">
                {/* AI Video Generator */}
                <div className="col-span-2">
                  <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-transparent to-blue-600/20 opacity-0 group-hover:opacity-100 transition duration-500"></div>
                    <div className="relative z-10">
                      <h2 className="text-2xl font-bold mb-2">AI Video Generator</h2>
                      <p className="text-gray-300 mb-6">Turn Your Ideas into Amazing Videos with AI</p>
                      <input
                        type="text"
                        placeholder="Enter your idea..."
                        className="w-full mb-6 px-4 py-3 bg-purple-500/10 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500/60 text-white placeholder-gray-500"
                      />
                      <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-3 rounded-lg transition-all duration-300 shadow-lg shadow-purple-500/50">
                        Generate Video
                      </button>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl"></div>
                  </div>
                </div>

                {/* Usage Statistics */}
                <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6">
                  <h3 className="text-sm font-bold text-gray-400 mb-4">USAGE STATISTICS</h3>
                  <div className="mb-8">
                    <div className="text-3xl font-bold mb-1">5 <span className="text-sm text-gray-400">out of 30</span></div>
                    <p className="text-gray-400 text-sm">Videos Created</p>
                    <div className="w-full bg-purple-500/20 rounded-full h-2 mt-3">
                      <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full w-1/6"></div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-purple-500/20">
                    <h4 className="text-sm font-bold text-gray-400 mb-3">Project Insights</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>Views</span>
                        <span>↗</span>
                      </div>
                      <div className="h-12 bg-gradient-to-r from-purple-900/40 via-blue-900/40 to-purple-900/40 rounded-lg flex items-end justify-around p-2 gap-1">
                        {[2, 4, 3, 5, 4, 6, 7, 8, 5, 9, 8, 7, 9, 8].map((h, i) => (
                          <div key={i} className="flex-1 bg-gradient-to-t from-purple-500 to-blue-500 rounded-sm" style={{height: `${h * 4}%`}}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* My Recent Projects */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">My Recent Projects</h3>
                  <a href="#" className="text-purple-400 hover:text-purple-300 flex items-center gap-2 text-sm">View All <ChevronRight className="w-4 h-4" /></a>
                </div>
                <div className="grid grid-cols-3 gap-6">
                  {videoProjects.slice(0, 3).map(project => (
                    <div key={project.id} className="group cursor-pointer">
                      <div className="relative mb-3 rounded-lg overflow-hidden h-40 bg-gradient-to-br from-gray-800 to-gray-900">
                        <div style={{background: project.image}} className="w-full h-full"></div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                          <Play className="w-8 h-8 opacity-0 group-hover:opacity-100 transition fill-white" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-xs font-bold">{project.duration}</div>
                      </div>
                      <h4 className="font-semibold text-sm mb-2 group-hover:text-purple-400 transition">{project.title}</h4>
                      <div className="flex gap-4 text-xs text-gray-500">
                        <span>👁 {project.views}</span>
                        <span>❤ {(project.likes * 100).toFixed(0)}</span>
                        <span>📤 {project.shares}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features Section */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Features</h3>
                  <a href="#" className="text-purple-400 hover:text-purple-300 flex items-center gap-2 text-sm">View All <ChevronRight className="w-4 h-4" /></a>
                </div>
                <div className="grid grid-cols-3 gap-6">
                  {[
                    { title: 'Templates', icon: '📋' },
                    { title: 'Media Library', icon: '🖼' },
                    { title: 'Styles', icon: '🎨' },
                  ].map((feature, i) => (
                    <div key={i} className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8 hover:border-purple-500/60 transition cursor-pointer text-center">
                      <div className="text-4xl mb-4">{feature.icon}</div>
                      <h4 className="font-bold">{feature.title}</h4>
                    </div>
                  ))}
                </div>
              </div>

              {/* My Recent Projects - Second row */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">My Recent Projects</h3>
                  <a href="#" className="text-purple-400 hover:text-purple-300 flex items-center gap-2 text-sm">View All <ChevronRight className="w-4 h-4" /></a>
                </div>
                <div className="grid grid-cols-4 gap-6">
                  {videoProjects.map(project => (
                    <div key={project.id} className="group cursor-pointer">
                      <div className="relative mb-3 rounded-lg overflow-hidden h-40 bg-gradient-to-br from-gray-800 to-gray-900">
                        <div style={{background: project.image}} className="w-full h-full"></div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                          <Play className="w-8 h-8 opacity-0 group-hover:opacity-100 transition fill-white" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-xs font-bold">{project.duration}</div>
                      </div>
                      <h4 className="font-semibold text-sm mb-2 group-hover:text-purple-400 transition">{project.title}</h4>
                      <div className="flex gap-4 text-xs text-gray-500">
                        <span>👁 {project.views}</span>
                        <span>❤ {(project.likes * 100).toFixed(0)}</span>
                        <span>📤 {project.shares}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Section */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-600 rounded-full flex items-center justify-center">💬</div>
                    <h4 className="text-xl font-bold">Help Center</h4>
                  </div>
                  <p className="text-gray-400 text-sm mb-6">Got questions? Visit our FAQ or get in touch will support team</p>
                  <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-bold text-sm transition">Get Help</button>
                </div>

                <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center">💎</div>
                    <h4 className="text-xl font-bold">Upgrade Plan</h4>
                  </div>
                  <ul className="text-gray-400 text-sm space-y-1 mb-6">
                    <li>• More videos per month</li>
                    <li>• Priority support</li>
                  </ul>
                  <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-bold text-sm transition">Upgrade</button>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-center items-center gap-6 text-xs text-gray-500 border-t border-purple-500/20 pt-8">
                <span>© 2024 CUTZ. All rights reserved</span>
                <a href="#" className="hover:text-gray-300 transition">Terms</a>
                <a href="#" className="hover:text-gray-300 transition">Privacy</a>
                <a href="#" className="hover:text-gray-300 transition">Support</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}