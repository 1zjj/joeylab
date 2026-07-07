import { mediaPath } from '@/utils/mediaPath'

export interface ProfileLink {
  label: string
  url?: string
  type?: 'text' | 'icon' | 'plain'
  icon?: string
  ariaLabel?: string
}

export interface Profile {
  labName: string
  name: string
  title: string
  description: string
  researchDirections: string[]
  links: ProfileLink[]
  image?: string
  imageAlt?: string
  photoLabel?: string
}

export const profile: Profile = {
  labName: "Joey's Lab",
  name: 'Zhengyi Chen',
  title: 'Principal Investigator / Professor',
  description:
    "Joey's Lab explores intelligent robotics for future infrastructure, focusing on autonomous navigation, dexterous manipulation, multi-agent collaboration, and foundation-model-driven infrastructure intelligence.",
  researchDirections: [
    'Autonomous Navigation and Dexterous Manipulation for Construction Robots',
    'Multi-Agent Collaboration and Scheduling Optimization',
    'Foundation-Model-Driven Infrastructure Governance',
  ],
  links: [
    {
      label: 'zhengyi.chen[at]seu.edu.cn',
      type: 'plain',
    },
    {
      label: 'LinkedIn',
      type: 'icon',
      url: 'https://www.linkedin.com/in/zhengyi-chen/',
      icon: mediaPath('media/icons/linkedin.webp'),
      ariaLabel: 'LinkedIn profile',
    },
    {
      label: 'Google Scholar',
      type: 'icon',
      url: 'https://scholar.google.com/citations?user=NC8PZVQAAAAJ&hl=zh-CN',
      icon: mediaPath('media/icons/google-scholar.svg'),
      ariaLabel: 'Google Scholar profile',
    },
    {
      label: 'CV',
      type: 'text',
      url: '#',
    },
  ],
  image: '/placeholders/pi-placeholder.jpg',
  imageAlt: 'Zhengyi Chen',
  photoLabel: 'Profile photo',
}
