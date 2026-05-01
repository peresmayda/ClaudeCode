// ─── KPI / Profile Overview ───────────────────────────────────────────────
export const profileKPIs = [
  { label: 'Followers', value: 284521, formatted: '284,521', change: '+5.2%', positive: true },
  { label: 'Following', value: 1043, formatted: '1,043', change: null, positive: null },
  { label: 'Total Posts', value: 892, formatted: '892', change: null, positive: null },
  { label: 'Avg Engagement Rate', value: 3.8, formatted: '3.8%', change: '+0.4%', positive: true },
]

// ─── Story KPI Cards ───────────────────────────────────────────────────────
export const storyKPIs = [
  {
    label: 'Story exits',
    value: '186,704',
    change: '-20.7%',
    positive: false,
    bg: '#7C3AED',
  },
  {
    label: 'Stories replies',
    value: '5,278',
    change: '-19.5%',
    positive: false,
    bg: '#C026D3',
  },
  {
    label: 'Story reach',
    value: '2,144,419',
    change: '-31.5%',
    positive: false,
    bg: '#E11D48',
  },
  {
    label: 'Story impressions',
    value: '2,187,666',
    change: '-31.5%',
    positive: false,
    bg: '#F97316',
  },
]

// ─── Donut chart – content type distribution ───────────────────────────────
export const contentTypeData = [
  { name: 'VIDEO', value: 79.6, color: '#7C3AED' },
  { name: 'IMAGE', value: 20.4, color: '#E9D5FF' },
]

// ─── Impressions bar chart – daily data for 2024 ──────────────────────────
function seed(n: number): number {
  // Simple deterministic pseudo-random from an index
  const x = Math.sin(n + 1) * 10000
  return x - Math.floor(x)
}

function generateDailyImpressions(): { date: string; impressions: number }[] {
  const data: { date: string; impressions: number }[] = []
  const start = new Date('2024-01-01')
  const end = new Date('2024-12-31')

  // Spikes keyed by ISO date string
  const spikes: Record<string, number> = {
    '2024-01-20': 29000,
    '2024-11-19': 20000,
  }

  let current = new Date(start)
  let idx = 0
  while (current <= end) {
    const iso = current.toISOString().slice(0, 10)
    const base = Math.round(seed(idx) * 12000) + 2000
    const value = spikes[iso] !== undefined ? spikes[iso] : base
    data.push({ date: iso, impressions: value })
    current.setDate(current.getDate() + 1)
    idx++
  }
  return data
}

export const dailyImpressions = generateDailyImpressions()

// ─── Monthly aggregate for engagement line chart ──────────────────────────
export const monthlyEngagement = [
  { month: 'Jan', reach: 210000, impressions: 230000 },
  { month: 'Feb', reach: 195000, impressions: 215000 },
  { month: 'Mar', reach: 220000, impressions: 240000 },
  { month: 'Apr', reach: 240000, impressions: 260000 },
  { month: 'May', reach: 230000, impressions: 255000 },
  { month: 'Jun', reach: 215000, impressions: 235000 },
  { month: 'Jul', reach: 250000, impressions: 275000 },
  { month: 'Aug', reach: 260000, impressions: 285000 },
  { month: 'Sep', reach: 245000, impressions: 270000 },
  { month: 'Oct', reach: 235000, impressions: 258000 },
  { month: 'Nov', reach: 280000, impressions: 310000 },
  { month: 'Dec', reach: 265000, impressions: 290000 },
]

// ─── Stories table rows ───────────────────────────────────────────────────
export interface StoryRow {
  id: number
  date: string
  url: string
  type: 'IMAGE' | 'VIDEO'
  reach: number
  impressions: number
  replies: number
  exits: number
}

export const storiesTableData: StoryRow[] = [
  {
    id: 1,
    date: 'Mar 12, 2024',
    url: 'https://instagram.com/stories/soyfira/1',
    type: 'VIDEO',
    reach: 1321,
    impressions: 1321,
    replies: 47,
    exits: 182,
  },
  {
    id: 2,
    date: 'Apr 14, 2024',
    url: 'https://instagram.com/stories/soyfira/2',
    type: 'IMAGE',
    reach: 4105,
    impressions: 4274,
    replies: 47,
    exits: 354,
  },
  {
    id: 3,
    date: 'May 14, 2024',
    url: 'https://instagram.com/stories/soyfira/3',
    type: 'IMAGE',
    reach: 2843,
    impressions: 2918,
    replies: 47,
    exits: 391,
  },
  {
    id: 4,
    date: 'Jun 20, 2024',
    url: 'https://instagram.com/stories/soyfira/4',
    type: 'VIDEO',
    reach: 3210,
    impressions: 3456,
    replies: 23,
    exits: 287,
  },
  {
    id: 5,
    date: 'Jul 8, 2024',
    url: 'https://instagram.com/stories/soyfira/5',
    type: 'IMAGE',
    reach: 5670,
    impressions: 5890,
    replies: 61,
    exits: 423,
  },
]
