export interface ProfileLink {
  label: string
  url: string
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
  title: 'Principal Investigator / Assistant Professor',
  description:
    "Joey's Lab explores intelligent robotics for future infrastructure, focusing on autonomous navigation, dexterous manipulation, multi-agent collaboration, and foundation-model-driven infrastructure intelligence.",
  researchDirections: [
    'Autonomous Navigation and Dexterous Manipulation for Construction Robots',
    'Multi-Agent Collaboration and Scheduling Optimization',
    'Foundation-Model-Driven Infrastructure Governance',
  ],
  links: [
    { label: 'Email', url: '#' },
    { label: 'GitHub', url: '#' },
    { label: 'LinkedIn', url: '#' },
    { label: 'Google Scholar', url: '#' },
    { label: 'CV', url: '#' },
  ],
  image: '/placeholders/pi-placeholder.jpg',
  imageAlt: 'Zhengyi Chen',
  photoLabel: 'Profile photo',
}
