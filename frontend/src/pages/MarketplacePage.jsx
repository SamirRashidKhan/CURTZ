import React, { useMemo, useState } from 'react';
import { BadgeDollarSign, Search, ShoppingBag, Sparkles, Upload } from 'lucide-react';

const categories = ['All', 'Launch', 'Travel', 'Brand', 'Social'];

export default function MarketplacePage({
  activeView,
  templates,
  useTemplate,
  publishTemplate,
  monetization,
  setMessage,
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [draft, setDraft] = useState({
    title: 'Cinematic Travel Pack',
    category: 'Travel',
    price: '29',
    prompt: 'Create a cinematic destination reel with ambient transitions.',
  });

  const filteredTemplates = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return templates.filter((template) => {
      const matchesFilter = filter === 'All' || template.category === filter;
      const matchesQuery = !normalized ||
        `${template.title} ${template.category} ${template.author} ${template.description}`.toLowerCase().includes(normalized);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query, templates]);

  function handlePublish() {
    if (!draft.title.trim() || !draft.price.trim()) {
      setMessage('Add a title and price before publishing.');
      return;
    }
    publishTemplate({
      id: `template-${Date.now()}`,
      title: draft.title.trim(),
      category: draft.category,
      price: draft.price.trim(),
      description: 'Community-ready template with editable scenes.',
      prompt: draft.prompt.trim(),
      author: 'Sameer Khan',
      featured: false,
    });
    setDraft((current) => ({ ...current, title: '', price: '', prompt: '' }));
  }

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
            Community + monetization
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">{activeView.title}</h1>
        <p className="mt-1.5 max-w-3xl text-sm text-gray-500 dark:text-gray-400">{activeView.subtitle}</p>
      </section>

      {/* Main Content */}
      <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {/* Search & Filter */}
          <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Template Marketplace</h3>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Browse ready-made templates or publish your own.</p>
            </div>
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="relative min-w-0 flex-1 xl:max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search templates..."
                  className="w-full rounded-full border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 py-2.5 pl-11 pr-4 text-sm text-gray-900 dark:text-gray-200 outline-none transition placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${filter === category
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-700'
                      }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Template Grid */}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredTemplates.map((template) => (
              <article key={template.id} className="group rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 transition hover:-translate-y-1 hover:border-gray-300 dark:hover:border-zinc-700">
                <div className="relative mb-4 h-32 overflow-hidden rounded-lg" style={{ background: template.gradient }}>
                  <div className="absolute left-2.5 top-2.5 rounded-full border border-white/20 bg-black/30 px-2 py-0.5 text-xs text-white">
                    {template.category}
                  </div>
                  {template.featured && (
                    <div className="absolute right-2.5 top-2.5 rounded-full border border-white/20 bg-black/30 px-2 py-0.5 text-xs text-white">
                      Featured
                    </div>
                  )}
                  <div className="absolute bottom-2.5 left-2.5 rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-xs font-medium text-white">
                    ${template.price}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">{template.title}</h3>
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">by {template.author}</p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-gray-400">
                    <ShoppingBag className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{template.description}</p>
                <button
                  type="button"
                  onClick={() => useTemplate(template)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition"
                >
                  <Sparkles className="h-4 w-4" />
                  Use Template
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Marketplace Stats */}
          <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
            <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Marketplace Snapshot</div>
            <div className="mt-4 space-y-3">
              {[
                { label: 'Templates', value: templates.length, note: 'Published' },
                { label: 'Your Listings', value: templates.filter((t) => t.author === 'Sameer Khan').length, note: 'Seller portfolio' },
                { label: 'Est. Revenue', value: '$184', note: 'From sales' },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-3">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400">{item.label}</div>
                  <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">{item.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{item.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sell Template */}
          <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sell Your Template</h3>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Publish your workflow pack.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Template title</label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
                  className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Category</label>
                  <select
                    value={draft.category}
                    onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
                    className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  >
                    {categories.filter((c) => c !== 'All').map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Price</label>
                  <input
                    type="text"
                    value={draft.price}
                    onChange={(event) => setDraft((current) => ({ ...current, price: event.target.value }))}
                    placeholder="29"
                    className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Template prompt</label>
                <textarea
                  value={draft.prompt}
                  onChange={(event) => setDraft((current) => ({ ...current, prompt: event.target.value }))}
                  rows={4}
                  className="w-full resize-none rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>
              <button
                type="button"
                onClick={handlePublish}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition"
              >
                <Upload className="h-4 w-4" />
                Publish Template
              </button>
            </div>
          </div>

          {/* Monetization Info */}
          <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-500 dark:text-green-400">
                <BadgeDollarSign className="h-5 w-5" />
              </span>
              <div>
                <div className="text-base font-semibold text-gray-900 dark:text-white">Creator Monetization</div>
                <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
                  Turn your workflows into sellable products.
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-3">
                <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Creator rank</div>
                <div className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">{monetization.creatorRank}</div>
              </div>
              <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-3">
                <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Recurring revenue</div>
                <div className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">{monetization.monthlyRecurringRevenue}</div>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
