import { mediaPath } from '@/utils/mediaPath'

export interface Asset {
  name: string
  description: string
  image?: string
  mediaLabel?: string
}

export const assets: Asset[] = [
  {
    name: 'KUKA Construction Robot',
    description:
      '18-DoF gantry-based dual-arm construction robot system for coordinated planning, manipulation, and on-site robotic construction experiments.',
    image: mediaPath('media/images/assets/asset-kuka.webp'),
    mediaLabel: 'Media preview',
  },
  {
    name: 'Mobile Robot Platform',
    description:
      'AgileX mobile robot platform equipped with a Piper robotic arm for autonomous navigation, mobile manipulation, and integrated robot system experiments.',
    image: mediaPath('media/images/assets/asset-mobile-robot.webp'),
    mediaLabel: 'Media preview',
  },
  {
    name: 'Unitree Go2 Quadruped Robot',
    description:
      'Unitree Go2 quadruped robot platform for legged mobility, inspection, navigation, and future multi-robot collaboration experiments.',
    image: mediaPath('media/images/assets/asset-unitree-go2.webp'),
    mediaLabel: 'Media preview',
  },
  {
    name: 'Robotic Arm',
    description:
      'AgileX Piper robotic arm platform for motion planning, manipulation control, end-effector operation, and robotic task execution studies.',
    image: mediaPath('media/images/assets/asset-robotic-arm.webp'),
    mediaLabel: 'Media preview',
  },
  {
    name: 'Bambu Lab 3D Printing System',
    description:
      'Bambu Lab 3D printing system for rapid prototyping, robot parts fabrication, fixtures, and experimental hardware iteration.',
    image: mediaPath('media/images/assets/asset-bambu-lab.webp'),
    mediaLabel: 'Media preview',
  },
  {
    name: 'Sensors & Perception System',
    description:
      'Livox MID-360s LiDAR and Intel RealSense D435 RGB-D camera system for mapping, localization, perception, and scene understanding.',
    image: mediaPath('media/images/assets/asset-sensors.webp'),
    mediaLabel: 'Media preview',
  },
]
