import { mediaPath } from '@/utils/mediaPath'

export interface ResearchLink {
  label: string
  url: string
  external?: boolean
}

export interface ResearchItem {
  id: string
  title: string
  authors: string
  status: string
  links: ResearchLink[]
  description: string
  previewImage?: string
  desktopVideo?: string
  mobileVideo?: string
  mediaLabel?: string
}

export const RESEARCH_DEFAULT_VISIBLE = 3

export const research: ResearchItem[] = [
  {
    id: 'kuka-construction',
    title: 'KUKA Construction Robot: 18-DoF Coordinated Motion',
    authors: "Joey's Lab · Project Team",
    status: 'Active Project · 2026',
    links: [
      {
        label: 'Project Page',
        url: `${import.meta.env.BASE_URL}#/research/kuka-construction`,
        external: false,
      },
    ],
    description:
      'A coordinated planning and control project for a gantry-based dual-arm KUKA construction robot system with 18-axis motion.',
    previewImage: mediaPath('media/images/research/kuka-construction-800.webp'),
    desktopVideo: mediaPath('media/videos/research/kuka-construction-demo.mp4'),
    mobileVideo: mediaPath('media/videos/research/kuka-construction-demo-mobile.mp4'),
    mediaLabel: 'Media preview',
  },
  {
    id: 'semantic-navigation',
    title: 'Semantic Navigation for Infrastructure Robots',
    authors: "Joey's Lab · Project Team",
    status: 'Project Prototype · 2026',
    links: [
      {
        label: 'Project Page',
        url: `${import.meta.env.BASE_URL}#/research/semantic-navigation`,
        external: false,
      },
    ],
    description:
      'A research prototype exploring semantic mapping, visual grounding, LiDAR-camera fusion, and navigation in construction-like environments.',
    previewImage: mediaPath('media/images/research/semantic-navigation-poster.webp'),
    desktopVideo: mediaPath('media/videos/research/semantic-navigation-demo.mp4'),
    mobileVideo: mediaPath('media/videos/research/semantic-navigation-demo-mobile.mp4'),
    mediaLabel: 'Media preview',
  },
  {
    id: 'robotic-manipulation',
    title: 'Robotic Manipulation and Dexterous Operation',
    authors: "Joey's Lab · Project Team",
    status: 'Active Project · 2026',
    links: [{ label: 'Paper', url: '#' }],
    description:
      'A manipulation project focusing on robotic arm control, manipulation primitives, task execution, and future integration with vision-language models.',
    previewImage: mediaPath('media/images/research/robotic-manipulation-poster.webp'),
    desktopVideo: mediaPath('media/videos/research/robotic-manipulation-demo.mp4'),
    mobileVideo: mediaPath('media/videos/research/robotic-manipulation-demo-mobile.mp4'),
    mediaLabel: 'Media preview',
  },
  {
    id: 'future-research-i',
    title: 'Future Research Project I',
    authors: "Joey's Lab · Project Team",
    status: 'Upcoming Project · 2026',
    links: [{ label: 'Project Page', url: '#' }],
    description: 'A reserved research entry for an upcoming robotics project.',
    mediaLabel: 'Media preview',
  },
  {
    id: 'future-research-ii',
    title: 'Future Research Project II',
    authors: "Joey's Lab · Project Team",
    status: 'Upcoming Project · 2026',
    links: [{ label: 'Project Page', url: '#' }],
    description: 'A reserved research entry for an upcoming infrastructure robotics project.',
    mediaLabel: 'Media preview',
  },
]
