import React from 'react';
import { BadgeCheck, ChevronRight, Eye, Share2, Star } from 'lucide-react';

export function MetricChip({ icon: Icon, value }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-0.5 text-xs text-gray-500 dark:text-gray-400">
      <Icon className="h-3 w-3 text-gray-400 dark:text-gray-500" />
      {value}
    </span>
  );
}

export function SectionHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-2">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        {subtitle && <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
      </div>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-500 dark:text-blue-400 transition hover:text-blue-400 dark:hover:text-blue-300"
        >
          {actionLabel}
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export function ProjectCard({ project, onOpen, featured = false }) {
  const handleKeyDown = (event) => {
    if (!onOpen) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen(project);
    }
  };

  return (
    <article
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onClick={onOpen ? () => onOpen(project) : undefined}
      onKeyDown={onOpen ? handleKeyDown : undefined}
      className={`group w-full text-left transition ${onOpen ? 'cursor-pointer hover:-translate-y-0.5' : ''}`}
    >
      <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 transition hover:border-gray-300 dark:hover:border-zinc-700">
        <div className="project-thumb relative mb-3 h-32 overflow-hidden rounded-lg" style={{ background: project.gradient }}>
          <div className="absolute left-2.5 top-2.5 rounded-full border border-white/20 bg-black/30 dark:bg-black/40 px-2 py-0.5 text-xs text-white">
            {project.tag}
          </div>
          <div className="absolute bottom-2.5 right-2.5 rounded-full border border-white/20 bg-black/30 px-2 py-0.5 text-xs text-white">
            {project.duration}
          </div>
          {featured && (
            <div className="absolute bottom-2.5 left-2.5 rounded-full border border-blue-400/30 bg-blue-500/20 px-2 py-0.5 text-xs text-blue-100">
              Featured
            </div>
          )}
        </div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">{project.title}</h4>
            <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-gray-500 dark:text-gray-400">{project.prompt}</p>
          </div>
          <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400 dark:text-gray-500 transition group-hover:text-gray-600 dark:group-hover:text-gray-300" />
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 dark:text-gray-500">
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${project.status === 'Approved' ? 'bg-green-500/10 text-green-500 dark:text-green-400' :
              project.status === 'Ready for Review' ? 'bg-yellow-500/10 text-yellow-500 dark:text-yellow-400' :
                project.status === 'In Production' ? 'bg-blue-500/10 text-blue-500 dark:text-blue-400' :
                  project.status === 'Scheduled' ? 'bg-purple-500/10 text-purple-500 dark:text-purple-400' :
                    'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400'
            }`}>
            <BadgeCheck className="h-3 w-3" />
            {project.status}
          </span>
          <span>{project.updated}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <MetricChip icon={Eye} value={project.views.toLocaleString()} />
          <MetricChip icon={Star} value={project.likes.toLocaleString()} />
          <MetricChip icon={Share2} value={project.exports.toLocaleString()} />
        </div>
      </div>
    </article>
  );
}
