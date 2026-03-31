export const LIMIT = 30;

export const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'Welcome back, Sameer!',
    subtitle: 'Your studio overview keeps campaigns, approvals, and performance in one place.',
  },
  {
    id: 'create',
    label: 'Create Video',
    title: 'Create a new video workflow.',
    subtitle: 'Build a concept, queue a draft, and move it into production without leaving the workspace.',
  },
  {
    id: 'marketplace',
    label: 'Marketplace',
    title: 'Browse and sell templates.',
    subtitle: 'Use ready-made templates from the community or publish your own for monetization.',
  },
  {
    id: 'projects',
    label: 'My Projects',
    title: 'Manage active productions.',
    subtitle: 'Track status, reopen prompts, and move projects from draft to delivery.',
  },
  {
    id: 'planner',
    label: 'Planner',
    title: 'Plan and schedule content.',
    subtitle: 'Manage Instagram and YouTube publishing from a calendar-based content planner.',
  },
  {
    id: 'settings',
    label: 'Settings',
    title: 'Control your studio settings.',
    subtitle: 'Adjust notifications, exports, and workspace preferences from a dedicated page.',
  },
];

export const presets = [
  'Launch a premium sneaker drop with clean captions and sharp editorial cuts',
  'Turn a beach trip into a dreamy sunset travel reel with soft camera sweeps',
  'Create a clean product office promo with glass UI overlays and bold titles',
];

export const featureCards = [
  {
    id: 'templates',
    title: 'Templates',
    description: 'Start from reusable launch, promo, and product storytelling layouts.',
    action: 'Open templates',
    prompt: 'Build a luxury product launch teaser with layered type and animated transitions.',
  },
  {
    id: 'media',
    title: 'Media Library',
    description: 'Bring in assets, references, thumbnails, and production-ready visual blocks.',
    action: 'Open library',
    prompt: 'Generate a lifestyle campaign using city scenes, portrait shots, and floating labels.',
  },
  {
    id: 'styles',
    title: 'Styles',
    description: 'Apply a refined creative direction to motion, type, overlays, and color.',
    action: 'Load style',
    prompt: 'Create a premium editorial promo with restrained motion, cinematic pacing, and clean overlays.',
  },
];

export const aiInsights = [
  {
    id: 'short-form',
    title: 'Reels under 60s get 2x more engagement',
    detail: 'Shorter edits are retaining attention better across your recent campaign videos.',
    action: 'Trim long intros and move the strongest visual into the first 3 seconds.',
  },
  {
    id: 'audience-style',
    title: 'Your audience prefers travel + cinematic style',
    detail: 'Projects with scenic motion, wider frames, and soft editorial pacing are outperforming brand-heavy cuts.',
    action: 'Prioritize travel visuals, ambient transitions, and cinematic overlays in the next draft.',
  },
  {
    id: 'posting-window',
    title: 'Best time to post: 7-9 PM',
    detail: 'Your top-performing videos are clustering around evening publish windows.',
    action: 'Schedule the next export for the 7-9 PM slot to maximize early reach.',
  },
];

export const growthTips = [
  {
    id: 'hook-fast',
    title: 'Growth Tips',
    headline: 'Open with the payoff in the first 2 seconds',
    detail: 'Your strongest reels are the ones that show motion, destination, or product payoff before the intro settles in.',
    action: 'Lead with the hero shot, then backfill context with captions and fast scene support.',
  },
  {
    id: 'series-posting',
    title: 'Growth Tips',
    headline: 'Turn single winners into repeatable mini-series',
    detail: 'When one concept lands, follow it with part 2 and part 3 variations to keep momentum instead of resetting from zero.',
    action: 'Duplicate your best performer, change the hook angle, and keep the same visual identity.',
  },
];

export const bestPerformingNiche = {
  title: 'Your best performing niche',
  niche: 'Travel + cinematic storytelling',
  stat: '+38% engagement lift',
  detail: 'Scenic motion, premium pacing, and destination-led cuts are outperforming product-heavy edits across recent campaigns.',
  recommendation: 'Double down on premium travel reels, city guides, and atmospheric short edits with voice-over.',
};

export const trendingReelIdeas = [
  {
    id: 'travel-shot-list',
    title: '7-shot travel reel with a cinematic voice-over',
    detail: 'Build a fast scenic sequence with ambient transitions, map pins, and a premium closing CTA.',
    prompt: 'Create a 7-shot travel reel with cinematic voice-over, scenic transitions, premium captions, and an ending CTA.',
  },
  {
    id: 'behind-scenes',
    title: 'Behind-the-scenes creator workflow reel',
    detail: 'Show planning, shooting, editing, and final export in a polished day-in-the-life structure.',
    prompt: 'Create a behind-the-scenes creator workflow reel with planning scenes, edit desk moments, and a clean final reveal.',
  },
  {
    id: 'before-after',
    title: 'Before-and-after brand transformation short',
    detail: 'Use split transitions and punchy text to show the visual jump from old assets to the polished final system.',
    prompt: 'Create a before-and-after brand transformation reel with split-screen transitions, strong text hooks, and a confident outro.',
  },
];

export const videoLeaders = [
  {
    id: 'summer',
    title: 'Summer Adventure',
    views: '93',
    likes: '690',
    duration: '1:14',
    rank: '#1',
    chart: [14, 19, 22, 26, 34, 42, 52],
    gradient: '#191919',
  },
  {
    id: 'startup',
    title: 'Tech Startup Promo',
    views: '30',
    likes: '420',
    duration: '0:59',
    rank: '#2',
    chart: [12, 16, 14, 22, 29, 31, 37],
    gradient: '#151515',
  },
  {
    id: 'nature',
    title: 'Nature Timelapse',
    views: '30',
    likes: '300',
    duration: '1:26',
    rank: '#3',
    chart: [10, 15, 21, 18, 27, 30, 35],
    gradient: '#202020',
  },
];

export const starterProjects = [
  {
    id: 'sunset',
    title: 'Sunset Beach Scene',
    tag: 'Travel Reel',
    duration: '1:50',
    views: 1102,
    likes: 30,
    exports: 14,
    status: 'Ready for Review',
    updated: 'Updated 2h ago',
    prompt: 'Create a golden-hour beach reel with smooth pans, cinematic captions, and a soft synth soundtrack.',
    gradient: '#1a1a1a',
  },
  {
    id: 'office',
    title: 'Creative Office Promo',
    tag: 'Brand Film',
    duration: '1:30',
    views: 1034,
    likes: 138,
    exports: 18,
    status: 'Approved',
    updated: 'Updated 5h ago',
    prompt: 'Make a bright office promo with product cutaways, confident titles, and clean editorial transitions.',
    gradient: '#161616',
  },
  {
    id: 'architecture',
    title: 'Modern Architecture',
    tag: 'Showcase',
    duration: '2:30',
    views: 1034,
    likes: 301,
    exports: 24,
    status: 'In Production',
    updated: 'Updated yesterday',
    prompt: 'Generate an architecture showcase with aerial reveals and polished motion graphics.',
    gradient: '#1d1d1d',
  },
  {
    id: 'travel',
    title: 'Travel Highlights',
    tag: 'Destination Reel',
    duration: '2:24',
    views: 990,
    likes: 124,
    exports: 24,
    status: 'Scheduled',
    updated: 'Updated 1d ago',
    prompt: 'Turn scenic footage into a wanderlust trailer with map pins and bold destination titles.',
    gradient: '#181818',
  },
];

export function makeProject(prompt, count) {
  const gradients = [
    '#181818',
    '#141414',
    '#202020',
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

export function chartPoints(values) {
  const max = Math.max(...values);
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 88 - (value / max) * 58;
      return `${x},${y}`;
    })
    .join(' ');
}
