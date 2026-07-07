export interface Asset {
  name: string
  description: string
  image?: string
  mediaLabel?: string
}

export const assets: Asset[] = [
  {
    name: 'KUKA Construction Robot',
    description: 'Placeholder for the 18-DoF construction robot system.',
    image: '/placeholders/asset-kuka.jpg',
    mediaLabel: 'Media preview',
  },
  {
    name: 'Mobile Robot Platform',
    description:
      'Placeholder for autonomous navigation and mobile manipulation experiments.',
    image: '/placeholders/asset-navigation.jpg',
    mediaLabel: 'Media preview',
  },
  {
    name: 'Robotic Arm',
    description:
      'Placeholder for manipulation, planning, and dexterous operation studies.',
    image: '/placeholders/asset-arm.jpg',
    mediaLabel: 'Media preview',
  },
  {
    name: 'Sensors & Perception System',
    description:
      'Placeholder for LiDAR, RGB-D cameras, and perception hardware.',
    image: '/placeholders/asset-sensors.jpg',
    mediaLabel: 'Media preview',
  },
]
