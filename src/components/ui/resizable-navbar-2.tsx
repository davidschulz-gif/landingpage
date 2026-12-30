'use client'
import { cn } from '@/lib/utils'
import { IconMenu2, IconX } from '@tabler/icons-react'
import { Link } from '@/i18n/navigation'
import React, { useEffect, useRef, useState } from 'react'

interface NavbarProps {
  children: React.ReactNode
  className?: string
  setDoNotShowMegaMenu?: any
}

interface NavBodyProps {
  children: React.ReactNode
  className?: string
  visible?: boolean
}

interface NavItemsProps {
  items: {
    name: string
    link: string
  }[]
  className?: string
  onItemClick?: () => void
}

interface MobileNavProps {
  children: React.ReactNode
  className?: string
  visible?: boolean
}

interface MobileNavHeaderProps {
  children: React.ReactNode
  className?: string
}

interface MobileNavMenuProps {
  children: React.ReactNode
  className?: string
  isOpen: boolean
  onClose: () => void
}

export const Navbar = ({
  children,
  className,
  setDoNotShowMegaMenu,
}: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState<boolean>(false)

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 100
      setVisible(scrolled)
      if (setDoNotShowMegaMenu) {
        setDoNotShowMegaMenu(scrolled)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [setDoNotShowMegaMenu])

  return (
    <div
      ref={ref}
      className={cn(
        'sticky inset-x-0 top-2 z-[1000] w-full px-4 transition-all duration-300',
        {
          '-top-4': !visible,
        },
        className
      )}
    >
      {React.Children.map(children, child =>
        React.isValidElement(child) ? React.cloneElement(child) : child
      )}
    </div>
  )
}

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <div
      style={{
        backdropFilter: visible
          ? 'blur(20px) saturate(180%)'
          : 'blur(12px) saturate(180%)',
        transform: visible ? 'translateY(20px)' : 'translateY(0px)',
      }}
      className={cn(
        'relative z-[60] mx-auto hidden w-full max-w-[98%] 2xl:max-w-[1700px] flex-row items-center justify-between bg-white/70 dark:bg-neutral-950/70 lg:flex rounded-full',
        'transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
        'border-none px-4 xl:px-8 py-2.5',
        className
      )}
    >
      {children}
    </div>
  )
}

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        ' hidden flex-1 space-x-1 xl:space-x-2 text-sm font-medium text-zinc-600 transition duration-200 hover:text-zinc-800 lg:flex whitespace-nowrap shrink-0',
        className
      )}
    >
      {items.map((item, idx) => (
        <Link
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className='relative px-3 xl:px-4 py-2 text-neutral-600 dark:text-neutral-300 whitespace-nowrap shrink-0'
          key={`link-${idx}`}
          href={item.link}
        >
          {hovered === idx && (
            <div
              className='absolute inset-0 h-full w-full bg-gray-100 dark:bg-neutral-800 transition-opacity duration-200'
            />
          )}
          <span className='relative z-20 uppercase whitespace-nowrap'>{item.name}</span>
        </Link>
      ))}
    </div>
  )
}

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <div
      style={{
        backdropFilter: visible ? 'blur(10px)' : 'none',
        transform: visible ? 'translateY(20px)' : 'translateY(0px)',
      }}
      className={cn(
        'relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between bg-transparent px-0 py-2 rounded-3xl transition-all duration-300 lg:hidden',
        visible && 'w-[90%] px-3 bg-white/80 dark:bg-neutral-950/80',
        className
      )}
    >
      {children}
    </div>
  )
}

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        'flex w-full flex-row items-center justify-between',
        className
      )}
    >
      {children}
    </div>
  )
}

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
  onClose,
}: MobileNavMenuProps) => {
  if (!isOpen) return null
  return (
    <div
      className={cn(
        'absolute right-0 top-16 z-50 flex w-full max-w-sm flex-col items-start justify-start gap-4 bg-white px-4 py-8 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] dark:bg-neutral-950 transition-all duration-200',
        className
      )}
    >
      {children}
    </div>
  )
}

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean
  onClick: () => void
}) => {
  return isOpen ? (
    <IconX className='text-black dark:text-white' onClick={onClick} />
  ) : (
    <IconMenu2 className='text-black dark:text-white' onClick={onClick} />
  )
}

export const NavbarLogo = ({ visible }: { visible?: boolean }) => {
  return (
    <Link
      href='/'
      className={`relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'
        }`}
    >
      <div className='bg-black size-4 m-3'></div>
      <span
        className='text-center uppercase font-logo font-normal'
        style={{
         
        }}
      >
        TYPUS
      </span>
    </Link>
  )
}

export const NavbarButton = ({
  href,
  as: Tag = 'a',
  children,
  className,
  variant = 'primary',
  ...props
}: {
  href?: string
  as?: React.ElementType
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'dark' | 'gradient'
} & (
    | React.ComponentPropsWithoutRef<'a'>
    | React.ComponentPropsWithoutRef<'button'>
  )) => {
  const baseStyles =
    'px-4 py-2  bg-white button bg-white text-black text-sm font-bold relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center'

  const variantStyles = {
    primary:
      'shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]',
    secondary: 'bg-transparent shadow-none dark:text-white',
    dark: 'bg-black text-white shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]',
    gradient:
      'bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset]',
  }

  return (
    <Link
      href={href || '#'}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...(props as any)}
    >
      {children}
    </Link>
  )
}
