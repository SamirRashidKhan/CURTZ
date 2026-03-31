import React, { useMemo, useState } from 'react';
import { BellRing, Image as ImageIcon, Plus, Video } from 'lucide-react';

function buildCalendarDays(baseDate, scheduledPosts) {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  return Array.from({ length: totalCells }, (_, index) => {
    const dayNumber = index - startOffset + 1;
    const inMonth = dayNumber >= 1 && dayNumber <= daysInMonth;
    const date = inMonth ? new Date(year, month, dayNumber) : null;
    const iso = date ? date.toISOString().slice(0, 10) : null;
    const items = iso ? scheduledPosts.filter((post) => post.date === iso) : [];
    return { inMonth, dayNumber, iso, items };
  });
}

export default function PlannerPage({
  activeView,
  scheduledPosts,
  addScheduledPost,
  toggleReminder,
  setMessage,
}) {
  const today = useMemo(() => new Date(), []);
  const [title, setTitle] = useState('Evening travel reel');
  const [platform, setPlatform] = useState('instagram');
  const [date, setDate] = useState(today.toISOString().slice(0, 10));
  const [time, setTime] = useState('19:30');
  const [reminder, setReminder] = useState(true);
  const [selectedDate, setSelectedDate] = useState(today.toISOString().slice(0, 10));

  const calendarDays = useMemo(() => buildCalendarDays(today, scheduledPosts), [today, scheduledPosts]);
  const monthLabel = today.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const selectedItems = scheduledPosts.filter((post) => post.date === selectedDate);

  function handleSchedule() {
    if (!title.trim()) {
      setMessage('Add a post title before scheduling.');
      return;
    }
    addScheduledPost({
      id: `${platform}-${Date.now()}`,
      title: title.trim(),
      platform,
      date,
      time,
      reminder,
    });
    setSelectedDate(date);
    setTitle('');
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
            Publishing workflow
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">{activeView.title}</h1>
        <p className="mt-1.5 max-w-3xl text-sm text-gray-500 dark:text-gray-400">{activeView.subtitle}</p>
      </section>

      {/* Main Content */}
      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        {/* Schedule Form Sidebar */}
        <aside className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800 fade-in">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Schedule Content</h3>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Create a publishing slot.</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Post title</label>
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Launch teaser, travel reel..."
                className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Platform</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'instagram', label: 'Instagram', icon: ImageIcon },
                  { id: 'youtube', label: 'YouTube', icon: Video },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = platform === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPlatform(item.id)}
                      className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${active
                          ? 'border-blue-500 bg-blue-500/10 text-blue-500 dark:text-blue-400'
                          : 'border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800'
                        }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 dark:[&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 dark:[&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setReminder((current) => !current)}
              className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition ${reminder
                  ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/10'
                  : 'border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 hover:bg-gray-100 dark:hover:bg-zinc-800'
                }`}
            >
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Post reminder</div>
                <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Get notified before publishing.</div>
              </div>
              <BellRing className={`h-4 w-4 ${reminder ? 'text-blue-500 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`} />
            </button>

            <button
              type="button"
              onClick={handleSchedule}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition"
            >
              <Plus className="h-4 w-4" />
              Schedule Post
            </button>
          </div>
        </aside>

        {/* Calendar & Posts */}
        <div className="space-y-6">
          {/* Calendar */}
          <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Calendar View</h3>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{monthLabel}</p>
            </div>
            <div className="mb-3 grid grid-cols-7 text-center text-xs font-medium text-gray-500 dark:text-gray-400">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, index) => (
                <button
                  key={`${day.iso ?? 'empty'}-${index}`}
                  type="button"
                  onClick={() => day.iso && setSelectedDate(day.iso)}
                  className={`min-h-[80px] rounded-lg border p-2 text-left transition ${day.iso === selectedDate
                      ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/10'
                      : day.inMonth
                        ? 'border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 hover:bg-gray-100 dark:hover:bg-zinc-800'
                        : 'border-transparent bg-transparent opacity-30'
                    }`}
                >
                  {day.inMonth && (
                    <>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{day.dayNumber}</div>
                      <div className="mt-1.5 space-y-1">
                        {day.items.slice(0, 2).map((item) => (
                          <div key={item.id} className="rounded bg-gray-200 dark:bg-zinc-800 px-1.5 py-0.5 text-xs text-gray-700 dark:text-gray-300">
                            {item.platform === 'instagram' ? 'IG' : 'YT'} {item.time}
                          </div>
                        ))}
                        {day.items.length > 2 && (
                          <div className="text-xs text-gray-500 dark:text-gray-400">+{day.items.length - 2} more</div>
                        )}
                      </div>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Scheduled Posts & Summary */}
          <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Scheduled Posts</h3>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                  {selectedItems.length ? `Posts for ${selectedDate}` : 'Select a date'}
                </p>
              </div>
              <div className="space-y-2">
                {selectedItems.length ? (
                  selectedItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-3">
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{item.title}</div>
                        <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                          {item.platform === 'instagram' ? 'Instagram' : 'YouTube'} • {item.time}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleReminder(item.id)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${item.reminder ? 'bg-blue-500/10 text-blue-500 dark:text-blue-400' : 'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400'
                          }`}
                      >
                        {item.reminder ? 'Reminder on' : 'Reminder off'}
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="rounded-lg border border-dashed border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-6 text-center text-sm text-gray-500 dark:text-gray-400">
                    No scheduled posts for this date.
                  </div>
                )}
              </div>
            </div>

            <aside className="rounded-xl bg-white dark:bg-zinc-900 p-5 border border-gray-200 dark:border-zinc-800 fade-in">
              <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Planner Summary</div>
              <div className="mt-4 space-y-3">
                <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-3">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400">This month</div>
                  <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">{scheduledPosts.length}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Posts scheduled</div>
                </div>
                <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-3">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Reminders</div>
                  <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">{scheduledPosts.filter((item) => item.reminder).length}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Active notifications</div>
                </div>
                <div className="rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-4 py-3">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Next Publish</div>
                  <div className="mt-1 text-base font-semibold text-gray-900 dark:text-white">
                    {scheduledPosts[0] ? `${scheduledPosts[0].date} ${scheduledPosts[0].time}` : 'Not set'}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
