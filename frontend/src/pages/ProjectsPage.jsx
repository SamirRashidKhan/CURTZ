import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Filter,
  FolderOpen,
  History,
  MessageSquareText,
  Search,
  UserPlus,
  XCircle,
} from 'lucide-react';

const filters = ['All', 'Draft', 'Ready for Review', 'Approved', 'In Production', 'Scheduled'];

const collaborationSeed = {
  sunset: {
    comments: [
      { id: 'sunset-comment-1', author: 'Ayesha', time: '00:08', text: 'Open with the strongest wave shot.' },
      { id: 'sunset-comment-2', author: 'Sameer', time: '00:32', text: 'Add a destination title card here.' },
    ],
    tasks: [
      { id: 'sunset-task-1', title: 'Replace opening scene', assignee: 'Video Editor', status: 'In Progress' },
      { id: 'sunset-task-2', title: 'Finalize CTA caption', assignee: 'Motion Designer', status: 'Pending' },
    ],
    versions: [
      { id: 'sunset-version-3', label: 'v3.2', note: 'Color pass refined', by: 'Sameer', state: 'Latest' },
      { id: 'sunset-version-2', label: 'v3.1', note: 'Travel pacing updated', by: 'Ayesha', state: 'Approved' },
    ],
  },
  office: {
    comments: [{ id: 'office-comment-1', author: 'Rohan', time: '00:14', text: 'The product close-up looks strong.' }],
    tasks: [{ id: 'office-task-1', title: 'Export final vertical format', assignee: 'Producer', status: 'Completed' }],
    versions: [{ id: 'office-version-1', label: 'v2.0', note: 'Approved client-ready', by: 'Producer', state: 'Approved' }],
  },
  architecture: {
    comments: [{ id: 'arch-comment-1', author: 'Nina', time: '00:22', text: 'Blueprint overlay is working.' }],
    tasks: [{ id: 'arch-task-1', title: 'Review label placement', assignee: 'Creative Director', status: 'Pending' }],
    versions: [{ id: 'arch-version-1', label: 'v1.8', note: 'Review build', by: 'Nina', state: 'Review' }],
  },
  travel: {
    comments: [{ id: 'travel-comment-1', author: 'Studio Bot', time: '00:11', text: 'Peak retention at mountain reveal.' }],
    tasks: [{ id: 'travel-task-1', title: 'Schedule publish slot', assignee: 'Content Manager', status: 'Pending' }],
    versions: [{ id: 'travel-version-1', label: 'v2.4', note: 'Scheduled update', by: 'Content Manager', state: 'Scheduled' }],
  },
};

const assignees = ['Video Editor', 'Motion Designer', 'Producer', 'Creative Director', 'Content Manager'];

function ProjectCard({ project, onSelect, isSelected }) {
  return (
    <article
      onClick={() => onSelect(project)}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(project)}
      tabIndex={0}
      role="button"
      className={`group cursor-pointer rounded-xl border p-3 transition hover:-translate-y-0.5 ${isSelected
          ? 'border-blue-500 bg-blue-500/5 dark:bg-blue-500/10 ring-1 ring-blue-500/30'
          : 'border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-gray-300 dark:hover:border-zinc-700'
        }`}
    >
      <div className="relative mb-3 h-32 overflow-hidden rounded-lg" style={{ background: project.gradient }}>
        <div className="absolute left-2.5 top-2.5 rounded-full border border-white/20 bg-black/30 px-2 py-0.5 text-xs text-white">
          {project.tag}
        </div>
        <div className="absolute bottom-2.5 right-2.5 rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-xs text-white">
          {project.duration}
        </div>
      </div>
      <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{project.title}</h4>
      <p className="mt-1 line-clamp-2 text-xs text-gray-500 dark:text-gray-400">{project.prompt}</p>
      <div className="mt-2.5 flex items-center justify-between">
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${project.status === 'Approved' ? 'bg-green-500/10 text-green-500 dark:text-green-400' :
            project.status === 'Ready for Review' ? 'bg-yellow-500/10 text-yellow-500 dark:text-yellow-400' :
              project.status === 'In Production' ? 'bg-blue-500/10 text-blue-500 dark:text-blue-400' :
                project.status === 'Scheduled' ? 'bg-purple-500/10 text-purple-500 dark:text-purple-400' :
                  'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400'
          }`}>
          <CheckCircle2 className="h-3 w-3" />
          {project.status}
        </span>
        <span className="text-xs text-gray-400 dark:text-gray-500">{project.updated}</span>
      </div>
    </article>
  );
}

export default function ProjectsPage({ activeView, projects, openProject, updateProject, setMessage }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [localSearch, setLocalSearch] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id ?? null);
  const [commentDraft, setCommentDraft] = useState('');
  const [commentTime, setCommentTime] = useState('00:12');
  const [taskDraft, setTaskDraft] = useState('');
  const [taskAssignee, setTaskAssignee] = useState(assignees[0]);
  const [collaboration, setCollaboration] = useState(collaborationSeed);

  const filteredProjects = useMemo(() => {
    const query = localSearch.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter = activeFilter === 'All' || project.status === activeFilter;
      const matchesSearch = !query || `${project.title} ${project.tag} ${project.status} ${project.prompt}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, localSearch, projects]);

  useEffect(() => {
    if (!filteredProjects.length) return;
    if (!filteredProjects.some((project) => project.id === selectedProjectId)) {
      setSelectedProjectId(filteredProjects[0].id);
    }
  }, [filteredProjects, selectedProjectId]);

  const selectedProject = projects.find((project) => project.id === selectedProjectId) || filteredProjects[0] || projects[0];
  const projectCollab = collaboration[selectedProject?.id] || { comments: [], tasks: [], versions: [] };

  function handleAddComment() {
    if (!selectedProject || !commentDraft.trim()) {
      setMessage('Add a comment before submitting.');
      return;
    }
    setCollaboration((current) => {
      const currentState = current[selectedProject.id] || { comments: [], tasks: [], versions: [] };
      return {
        ...current,
        [selectedProject.id]: {
          ...currentState,
          comments: [{ id: `${selectedProject.id}-comment-${Date.now()}`, author: 'Sameer', time: commentTime, text: commentDraft.trim() }, ...currentState.comments],
        },
      };
    });
    setCommentDraft('');
    setMessage(`Comment added to ${selectedProject.title}.`);
  }

  function handleAssignTask() {
    if (!selectedProject || !taskDraft.trim()) {
      setMessage('Add a task title before assigning.');
      return;
    }
    setCollaboration((current) => {
      const currentState = current[selectedProject.id] || { comments: [], tasks: [], versions: [] };
      return {
        ...current,
        [selectedProject.id]: {
          ...currentState,
          tasks: [{ id: `${selectedProject.id}-task-${Date.now()}`, title: taskDraft.trim(), assignee: taskAssignee, status: 'Pending' }, ...currentState.tasks],
        },
      };
    });
    setTaskDraft('');
    setMessage(`Task assigned to ${taskAssignee}.`);
  }

  function handleApprove() {
    if (!selectedProject) return;
    updateProject(selectedProject.id, { status: 'Approved', updated: 'Updated just now' });
    setMessage(`${selectedProject.title} approved.`);
  }

  function handleReject() {
    if (!selectedProject) return;
    updateProject(selectedProject.id, { status: 'In Production', updated: 'Updated just now' });
    setMessage(`${selectedProject.title} sent back for changes.`);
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
            Collaboration workflow
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">{activeView.title}</h1>
        <p className="mt-1.5 max-w-3xl text-sm text-gray-500 dark:text-gray-400">{activeView.subtitle}</p>
      </section>

      {/* Search & Filters */}
      <section className="rounded-xl bg-white dark:bg-zinc-900 p-4 border border-gray-200 dark:border-zinc-800">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative min-w-0 flex-1 xl:max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              value={localSearch}
              onChange={(event) => setLocalSearch(event.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-full border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 py-2.5 pl-11 pr-4 text-sm text-gray-900 dark:text-gray-200 outline-none transition placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${activeFilter === filter
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-700'
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="grid gap-6 xl:grid-cols-[1fr_390px]">
        <div className="fade-in space-y-6">
          {/* Project Grid */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Project Library</h3>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{filteredProjects.length} projects match your filters.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={() => setSelectedProjectId(project.id)}
                  isSelected={selectedProjectId === project.id}
                />
              ))}
            </div>
          </div>

          {/* Selected Project Details */}
          {selectedProject && (
            <div className="rounded-2xl bg-white dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Timeline Comments</h3>
                  <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Review notes for {selectedProject.title}.</p>
                </div>
                <button
                  type="button"
                  onClick={() => openProject(selectedProject)}
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-500 dark:text-blue-400 transition hover:text-blue-400 dark:hover:text-blue-300"
                >
                  Open in Create
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
                {/* Comments */}
                <div className="space-y-3">
                  {projectCollab.comments.map((comment) => (
                    <div key={comment.id} className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{comment.author}</div>
                        <span className="rounded-full border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">{comment.time}</span>
                      </div>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{comment.text}</p>
                    </div>
                  ))}
                  <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                      <MessageSquareText className="h-4 w-4" />
                      Add timeline comment
                    </div>
                    <div className="grid gap-3 sm:grid-cols-[100px_1fr]">
                      <input
                        type="text"
                        value={commentTime}
                        onChange={(event) => setCommentTime(event.target.value)}
                        className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                      />
                      <input
                        type="text"
                        value={commentDraft}
                        onChange={(event) => setCommentDraft(event.target.value)}
                        placeholder="Leave a note..."
                        className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddComment}
                      className="mt-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 transition hover:bg-gray-50 dark:hover:bg-zinc-800"
                    >
                      Add Comment
                    </button>
                  </div>
                </div>

                {/* Task & Approval */}
                <div className="space-y-4">
                  <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                      <ClipboardList className="h-4 w-4" />
                      Assign tasks
                    </div>
                    <input
                      type="text"
                      value={taskDraft}
                      onChange={(event) => setTaskDraft(event.target.value)}
                      placeholder="Task title"
                      className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
                    />
                    <select
                      value={taskAssignee}
                      onChange={(event) => setTaskAssignee(event.target.value)}
                      className="mt-3 w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                    >
                      {assignees.map((assignee) => (
                        <option key={assignee} value={assignee}>{assignee}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleAssignTask}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 transition hover:bg-gray-50 dark:hover:bg-zinc-800"
                    >
                      <UserPlus className="h-4 w-4" />
                      Assign Task
                    </button>
                  </div>

                  <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-4">
                    <div className="mb-3 text-sm font-medium text-gray-900 dark:text-white">Approval Controls</div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={handleApprove}
                        className="flex items-center justify-center gap-2 rounded-lg bg-green-600 hover:bg-green-500 px-4 py-2 text-sm font-medium text-white transition"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={handleReject}
                        className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 transition hover:bg-gray-50 dark:hover:bg-zinc-800"
                      >
                        <XCircle className="h-4 w-4" />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 dark:text-blue-400">
                <FolderOpen className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">Collaboration Summary</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Active review workflow</div>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { label: 'Total Projects', value: projects.length },
                { label: 'Needs Review', value: projects.filter((p) => p.status === 'Ready for Review').length },
                { label: 'Assigned Tasks', value: Object.values(collaboration).reduce((sum, item) => sum + item.tasks.length, 0) },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-3">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400">{item.label}</div>
                  <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">{item.value}</div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMessage('Collaboration report prepared.')}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition"
            >
              Export Report
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {selectedProject && (
            <>
              <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                  <ClipboardList className="h-4 w-4" />
                  Assigned Tasks
                </div>
                <div className="space-y-2">
                  {projectCollab.tasks.map((task) => (
                    <div key={task.id} className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{task.title}</div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span>{task.assignee}</span>
                        <span>•</span>
                        <span>{task.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                  <History className="h-4 w-4" />
                  Version History
                </div>
                <div className="space-y-2">
                  {projectCollab.versions.map((version) => (
                    <div key={version.id} className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{version.label}</div>
                        <span className={`rounded-full px-2 py-0.5 text-xs ${version.state === 'Approved' ? 'bg-green-500/10 text-green-500 dark:text-green-400' :
                            version.state === 'Latest' ? 'bg-blue-500/10 text-blue-500 dark:text-blue-400' :
                              'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400'
                          }`}>
                          {version.state}
                        </span>
                      </div>
                      <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">{version.note}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">by {version.by}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </aside>
      </section>
    </div>
  );
}
