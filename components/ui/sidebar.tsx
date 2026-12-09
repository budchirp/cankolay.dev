'use client'

import { useState } from 'react'

import { Home, Pencil, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

import { Button, Center, cn, Column } from '@trash-kit/ui'

const links = [
  { label: 'Home', icon: <Home className='size-5' />, href: '/' },
  { label: 'Blog', icon: <Pencil className='size-5' />, href: '/blog' }
]

type SidebarNavigationProps = {
  showLabels: boolean
  onToggle?: () => void
}

function SidebarNavigation({ showLabels, onToggle }: SidebarNavigationProps) {
  const pathname = usePathname()

  return (
    <Column className='size-full gap-4 p-2 md:p-4'>
      <Button
        color='secondary'
        className='md:opacity-0 md:invisible'
        shape='circle'
        onClick={onToggle}
      >
        {showLabels ? <PanelLeftClose className='size-4' /> : <PanelLeftOpen className='size-4' />}
      </Button>

      <nav className='flex flex-col gap-2'>
        {links.map(({ label, icon, href }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

          return (
            <Link
              key={href}
              href={href}
              title={label}
              className={cn(
                'flex gap-2 h-10 w-full active:scale-97 min-w-0 items-center rounded-2xl border p-1.5 transition-all duration-300',
                isActive
                  ? 'border-outline-accent/25 bg-surface-accent/25 text-content-primary'
                  : 'border-outline text-content-tertiary hover:border-outline-hover hover:bg-surface-tertiary hover:text-content-primary'
              )}
            >
              <Center className='size-6 shrink-0'>{icon}</Center>

              <span
                className={cn(
                  'block min-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-[max-width,opacity] duration-200',
                  showLabels ? 'opacity-100' : 'opacity-0',
                  'md:opacity-100'
                )}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </nav>
    </Column>
  )
}

export function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 flex flex-col overflow-hidden',
        'border-r border-outline bg-surface-primary backdrop-blur-none',
        'transition-all duration-300 ease-in-out',
        isExpanded ? 'w-64 bg-surface-primary/75 backdrop-blur-xl' : 'w-14',
        'md:w-64'
      )}
    >
      <SidebarNavigation showLabels={isExpanded} onToggle={() => setIsExpanded((prev) => !prev)} />
    </aside>
  )
}

Sidebar.displayName = 'Sidebar'
