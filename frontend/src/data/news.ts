export interface NewsHighlight {
  text: string
  type: 'red' | 'blue'
}

export interface NewsItem {
  date: string
  text: string
  highlights?: NewsHighlight[]
}

export const NEWS_DEFAULT_VISIBLE = 8

export const news: NewsItem[] = [
  {
    date: 'Jul 2026',
    text: "Joey's Lab website prototype initialized.",
    highlights: [{ text: "Joey's Lab", type: 'blue' }],
  },
  {
    date: 'Jul 2026',
    text: 'Semantic Navigation project page added as a placeholder.',
    highlights: [{ text: 'Semantic Navigation', type: 'blue' }],
  },
  {
    date: 'Jul 2026',
    text: 'KUKA 18-DoF Construction Robot project added.',
    highlights: [{ text: 'KUKA 18-DoF Construction Robot', type: 'blue' }],
  },
  {
    date: 'Jul 2026',
    text: 'Robotic Manipulation research direction added.',
    highlights: [{ text: 'Robotic Manipulation', type: 'blue' }],
  },
  {
    date: 'Jun 2026',
    text: 'Assets section prepared for future equipment showcase.',
  },
  {
    date: 'Jun 2026',
    text: 'Mentoring section prepared for future lab members.',
  },
  {
    date: 'May 2026',
    text: 'Foundation-model-driven infrastructure intelligence direction added.',
    highlights: [{ text: 'Foundation-model-driven', type: 'red' }],
  },
  {
    date: 'May 2026',
    text: 'Multi-agent collaboration and scheduling direction added.',
    highlights: [{ text: 'Multi-agent collaboration', type: 'blue' }],
  },
  {
    date: 'Apr 2026',
    text: 'Autonomous navigation and dexterous manipulation direction added.',
    highlights: [{ text: 'Autonomous navigation', type: 'blue' }],
  },
]
