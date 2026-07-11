import { mediaPath } from '@/utils/mediaPath'

export interface ProfileLink {
  label: string
  url?: string
  type?: 'text' | 'icon' | 'plain'
  icon?: string
  ariaLabel?: string
}

export type ProfileTextSegment =
  | {
      type: 'text'
      text: string
    }
  | {
      type: 'strong'
      text: string
    }
  | {
      type: 'link'
      text: string
      url: string
    }

export interface ProfileParagraph {
  type: 'paragraph'
  segments: ProfileTextSegment[]
}

export interface ProfileBullet {
  type: 'bullet'
  segments: ProfileTextSegment[]
}

export type ProfileBioBlock = ProfileParagraph | ProfileBullet

export interface Profile {
  labName: string
  name: string
  title: string
  description: string
  researchDirections: string[]
  bioBlocks: ProfileBioBlock[]
  interestsBlocks: ProfileBioBlock[]
  links: ProfileLink[]
  image?: string
  imageAlt?: string
  photoLabel?: string
}

export const profile: Profile = {
  labName: "Joey's Lab",
  name: 'Zhengyi Chen 陈铮一',
  title: '',
  description:
    "Joey's Lab explores intelligent robotics for future infrastructure, focusing on autonomous navigation, dexterous manipulation, multi-agent collaboration, and foundation-model-driven infrastructure intelligence.",
  researchDirections: [
    'Autonomous Navigation and Dexterous Manipulation for Construction Robots',
    'Multi-Agent Collaboration and Scheduling Optimization',
    'Foundation-Model-Driven Infrastructure Governance',
  ],
  bioBlocks: [
    {
      type: 'paragraph',
      segments: [
        {
          type: 'text',
          text: 'I work in the Department of Intelligent Construction and Operations, School of Civil Engineering, ',
        },
        {
          type: 'link',
          text: 'Southeast University',
          url: 'https://www.seu.edu.cn/',
        },
        {
          type: 'text',
          text: ', as a professor.',
        },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        {
          type: 'text',
          text: 'Before joining Southeast, I was a postdoctoral researcher at ',
        },
        {
          type: 'link',
          text: 'Princeton University',
          url: 'https://www.princeton.edu/',
        },
        {
          type: 'text',
          text: ', working with ',
        },
        {
          type: 'link',
          text: 'Arash Adel',
          url: 'https://soa.princeton.edu/people/arash-adel',
        },
        {
          type: 'text',
          text: ' in the ',
        },
        {
          type: 'link',
          text: 'Embodied Computation Lab',
          url: 'https://research.princeton.edu/research-princeton/core-facilities-and-services/embodied',
        },
        {
          type: 'text',
          text: ' and ',
        },
        {
          type: 'link',
          text: 'ARG',
          url: 'https://www.adelresearchgroup.org/about',
        },
        {
          type: 'text',
          text: '. I received my Ph.D. from ',
        },
        {
          type: 'link',
          text: 'HKUST',
          url: 'https://hkust.edu.hk/',
        },
        {
          type: 'text',
          text: ", advised by Jack C.P. Cheng, and my bachelor's and master's degrees from ",
        },
        {
          type: 'link',
          text: 'Southeast University',
          url: 'https://www.seu.edu.cn/',
        },
        {
          type: 'text',
          text: ", along with a second master's degree from the ",
        },
        {
          type: 'link',
          text: 'University of Wisconsin–Madison',
          url: 'https://www.wisc.edu/',
        },
        {
          type: 'text',
          text: '.',
        },
      ],
    },
  ],
  interestsBlocks: [
    {
      type: 'paragraph',
      segments: [
        {
          type: 'text',
          text: 'My research focuses on ',
        },
        {
          type: 'strong',
          text: 'embodied AI for construction',
        },
        {
          type: 'text',
          text: ', with the aim of developing robots that perceive, reason, and act in unstructured built environments for a smarter and greener industry. Toward this goal, I am currently interested in:',
        },
      ],
    },
    {
      type: 'bullet',
      segments: [
        {
          type: 'strong',
          text: 'Foundation Models for Robotics:',
        },
        {
          type: 'text',
          text: ' Leveraging rich priors from vision-language and foundation models for robot navigation, manipulation, and task representation in the built environment.',
        },
      ],
    },
    {
      type: 'bullet',
      segments: [
        {
          type: 'strong',
          text: 'Embodied Intelligence at Construction Scale:',
        },
        {
          type: 'text',
          text: ' Retrofitting heavy construction machinery — integrated building machines, trucks, and beyond — into large-scale embodied agents; the body of an agent can be as large as a building.',
        },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        {
          type: 'text',
          text: 'If you are interested in academic collaboration, please feel free to reach out. ',
        },
        {
          type: 'strong',
          text: "I will have two Ph.D. openings for 2027, and I am also recruiting master's students and research assistants",
        },
        {
          type: 'text',
          text: ' — if our mission excites you, I would love to hear from you.',
        },
      ],
    },
  ],
  links: [
    {
      label: 'zhengyi.chen[at]seu.edu.cn',
      type: 'plain',
    },
    {
      label: 'Google Scholar',
      type: 'icon',
      url: 'https://scholar.google.com/citations?user=NC8PZVQAAAAJ&hl=zh-CN',
      icon: mediaPath('media/icons/google-scholar.svg'),
      ariaLabel: 'Google Scholar profile',
    },
    {
      label: 'LinkedIn',
      type: 'icon',
      url: 'https://www.linkedin.com/in/zhengyi-chen/',
      icon: mediaPath('media/icons/linkedin.webp'),
      ariaLabel: 'LinkedIn profile',
    },
  ],
  image: mediaPath('media/images/profile/zhengyi-chen.jpg'),
  imageAlt: 'Zhengyi Chen',
  photoLabel: 'Profile photo',
}
