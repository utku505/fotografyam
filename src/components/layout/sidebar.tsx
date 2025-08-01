'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  Search,
  Compass,
  Heart,
  MessageCircle,
  PlusSquare,
  Settings,
  LogOut,
  Menu,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { CreatePostModal } from '@/components/post/create-post-modal'

const navigationItems = [
  {
    label: 'Ana Sayfa',
    href: '/',
    icon: Home,
  },
  {
    label: 'Ara',
    href: '/search',
    icon: Search,
  },
  {
    label: 'Keşfet',
    href: '/explore',
    icon: Compass,
  },
  {
    label: 'Bildirimler',
    href: '/notifications',
    icon: Heart,
  },
  {
    label: 'Mesajlar',
    href: '/messages',
    icon: MessageCircle,
  },
]

export function Sidebar() {
  const { user, profile, signOut } = useAuth()
  const pathname = usePathname()
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  if (!user || !profile) {
    return null
  }

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <>
      <div
        className={cn(
          'flex h-full flex-col bg-background border-r transition-all duration-300',
          isCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {/* Header */}
        <div className="flex h-14 items-center justify-between px-4 border-b">
          {!isCollapsed && (
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold text-primary">PhotoShare</span>
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="h-8 w-8"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-2">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Button
                key={item.href}
                variant={isActive ? 'secondary' : 'ghost'}
                className={cn(
                  'w-full justify-start',
                  isCollapsed ? 'px-2' : 'px-3',
                  isActive && 'bg-secondary font-medium'
                )}
                asChild
              >
                <Link href={item.href}>
                  <item.icon className={cn('h-5 w-5', !isCollapsed && 'mr-3')} />
                  {!isCollapsed && item.label}
                </Link>
              </Button>
            )
          })}

          {/* Create Post */}
          <Button
            variant="ghost"
            className={cn(
              'w-full justify-start',
              isCollapsed ? 'px-2' : 'px-3'
            )}
            onClick={() => setIsCreatePostOpen(true)}
          >
            <PlusSquare className={cn('h-5 w-5', !isCollapsed && 'mr-3')} />
            {!isCollapsed && 'Oluştur'}
          </Button>

          {/* Profile */}
          <Button
            variant={pathname.startsWith('/profile') ? 'secondary' : 'ghost'}
            className={cn(
              'w-full justify-start',
              isCollapsed ? 'px-2' : 'px-3'
            )}
            asChild
          >
            <Link href={`/profile/${profile.username}`}>
              {isCollapsed ? (
                <Avatar
                  src={profile.avatar_url}
                  alt={profile.full_name || profile.username}
                  size="sm"
                />
              ) : (
                <>
                  <Avatar
                    src={profile.avatar_url}
                    alt={profile.full_name || profile.username}
                    size="sm"
                    className="mr-3"
                  />
                  Profil
                </>
              )}
            </Link>
          </Button>
        </nav>

        {/* Footer */}
        <div className="border-t p-2 space-y-1">
          <Button
            variant="ghost"
            className={cn(
              'w-full justify-start',
              isCollapsed ? 'px-2' : 'px-3'
            )}
            asChild
          >
            <Link href="/settings">
              <Settings className={cn('h-5 w-5', !isCollapsed && 'mr-3')} />
              {!isCollapsed && 'Ayarlar'}
            </Link>
          </Button>

          <Button
            variant="ghost"
            className={cn(
              'w-full justify-start text-destructive hover:text-destructive',
              isCollapsed ? 'px-2' : 'px-3'
            )}
            onClick={handleSignOut}
          >
            <LogOut className={cn('h-5 w-5', !isCollapsed && 'mr-3')} />
            {!isCollapsed && 'Çıkış Yap'}
          </Button>
        </div>
      </div>

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
      />
    </>
  )
}