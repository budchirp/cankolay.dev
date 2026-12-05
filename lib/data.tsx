
import { Database, Globe, Layers, Mail, Smartphone, Terminal } from 'lucide-react'
import { SiTelegram } from 'react-icons/si'
import CONSTANTS from '@/lib/constants'

import { Column, Heading } from '@trash-kit/ui'

export default {
  seo: {
    description: 'Software developer focused on web, Android, backend, and Linux systems.',
    keywords: [
      'budchirp',
      'who is budchirp',
      'about budchirp',
      'budchirp projects',
      'contact budchirp',
      'can kolay',
      'who is can kolay',
      'about can kolay',
      'contact can kolay',
      'can kolay projects'
    ]
  },

  projects: [
    {
      name: 'TwoDo',
      repo: 'budchirp/twodo'
    },
    {
      name: 'Zep Language',
      repo: 'budchirp/zep-lang'
    },
    {
      name: 'OxygeNvim',
      repo: 'oxygenvim/oxygenvim'
    }
  ],

  services: [
    {
      title: 'Linux & Systems Administration',
      description:
        'Linux server administration, system configuration, shell scripting, automation, and troubleshooting.',
      icon: <Terminal />
    },
    {
      title: 'Android Development',
      description:
        'Native Android application development with Kotlin, including application architecture, UI implementation, and platform integration.',
      icon: <Smartphone />
    },
    {
      title: 'Web Development',
      description:
        'Frontend development with React, Next.js, and TypeScript, building responsive and maintainable web applications.',
      icon: <Globe />
    },
    {
      title: 'Backend Development',
      description:
        'Developing server-side applications and REST APIs, working with database design, data management, and application logic.',
      icon: <Database />
    },
    {
      title: 'Full-Stack Development',
      description:
        'Developing complete applications across the frontend, backend, and database layers, from initial implementation to deployment.',
      icon: <Layers />
    }
  ],

  about: (
    <Column className='gap-2'>
      <Heading className='wrap-break-word' size='h4'>
        Full-Stack & Android Developer
      </Heading>

      <p className='text-content-secondary leading-relaxed'>
        Software developer with over five years of experience in web,
        Android, and backend development. I primarily work with Kotlin,
        TypeScript, and modern web technologies, with additional experience
        in Linux system administration and server-side development.
        I focus on writing maintainable software and building practical
        solutions across different platforms.
      </p>
    </Column>
  ),

  contact: {
    Email: {
      link: `mailto:${CONSTANTS.EMAIL}`,
      icon: <Mail />
    },

    Telegram: {
      link: `https://t.me/${CONSTANTS.USERNAME}`,
      icon: <SiTelegram />
    }
  }
} as const
