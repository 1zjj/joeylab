import { mediaPath } from '@/utils/mediaPath'

export interface ResearchLink {
  label: string
  url: string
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

export const research: ResearchItem[] = [
  {
    id: 'semantic-navigation',
    title: 'Semantic Navigation for Infrastructure Robots',
    authors: "Joey's Lab · Project Team",
    status: 'Project Prototype · 2026',
    links: [
      { label: 'Project Page', url: '#' },
      { label: 'Paper', url: '#' },
      { label: 'Code', url: '#' },
      { label: 'Video', url: '#' },
      { label: 'Summary', url: '#' },
    ],
    description:
      'A research prototype exploring semantic mapping, visual grounding, LiDAR-camera fusion, and navigation in construction-like environments.',
    previewImage: mediaPath('placeholders/research-semantic.jpg'),
    desktopVideo: '',
    mobileVideo: '',
    mediaLabel: 'Media preview',
  },
  {
    id: 'kuka-construction',
    title: 'KUKA Construction Robot: 18-DoF Coordinated Motion',
    authors: "Joey's Lab · Project Team",
    status: 'Active Project · 2026',
    links: [
      { label: 'Project Page', url: '#' },
      { label: 'Paper', url: '#' },
      { label: 'Code', url: '#' },
      { label: 'Video', url: '#' },
      { label: 'Summary', url: '#' },
    ],
    description:
      'A coordinated planning and control project for a gantry-based dual-arm KUKA construction robot system with 18-axis motion.',
    previewImage: mediaPath('media/images/research/kuka-construction-800.webp'),
    desktopVideo: mediaPath('media/videos/research/kuka-construction-demo.mp4'),
    mobileVideo: mediaPath('media/videos/research/kuka-construction-demo-mobile.mp4'),
    mediaLabel: 'Media preview',
  },
  {
    id: 'robotic-manipulation',
    title: 'Robotic Manipulation and Dexterous Operation',
    authors: "Joey's Lab · Project Team",
    status: 'Active Project · 2026',
    links: [
      { label: 'Project Page', url: '#' },
      { label: 'Paper', url: '#' },
      { label: 'Code', url: '#' },
      { label: 'Video', url: '#' },
      { label: 'Summary', url: '#' },
    ],
    description:
      'A manipulation project focusing on robotic arm control, manipulation primitives, task execution, and future integration with vision-language models.',
    previewImage: mediaPath('media/images/research/robotic-manipulation-poster.webp'),
    desktopVideo: mediaPath('media/videos/research/robotic-manipulation-demo.mp4'),
    mobileVideo: mediaPath('media/videos/research/robotic-manipulation-demo-mobile.mp4'),
    mediaLabel: 'Media preview',
  },
]
