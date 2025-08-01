'use client'

import { useState } from 'react'
import Link from 'next/link'

import { Search, MessageCircle, PlusSquare, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import { Avatar } from '@/components/ui/avatar'
import { SearchModal } from '@/components/search/search-modal'
import { NotificationsDropdown } from '@/components/notifications/notifications-dropdown'
import { CreatePostModal } from '@/components/post/create-post-modal'

export function Header() {
  const { user, profile } = useAuth()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false)

  if (!user || !profile) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60 shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group flex-shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-bold text-base sm:text-lg">P</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hidden sm:block">
              PhotoShare
            </span>
          </Link>
          
          <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
            <Button 
              variant="ghost" 
              asChild 
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors text-sm sm:text-base px-2 sm:px-4"
            >
              <Link href="/auth/login">Giriş Yap</Link>
            </Button>
            <Button 
              asChild 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-3 sm:px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base"
            >
              <Link href="/auth/register">Kayıt Ol</Link>
            </Button>
          </div>
        </div>
      </header>
    )
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60 shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group flex-shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-bold text-base sm:text-lg">P</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hidden sm:block">
              PhotoShare
            </span>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-lg mx-4 lg:mx-8">
            <Button
              variant="outline"
              className="w-full justify-start text-muted-foreground bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl h-10"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="mr-3 h-4 w-4" />
              <span className="hidden lg:inline">Fotoğraf, kişi veya etiket ara...</span>
              <span className="lg:hidden">Ara...</span>
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            {/* Mobile Search */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Create Post */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:flex hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl relative group"
              onClick={() => setIsCreatePostOpen(true)}
            >
              <PlusSquare className="h-5 w-5 group-hover:scale-110 transition-transform" />
            </Button>

            {/* Notifications */}
            <div className="relative">
              <NotificationsDropdown />
            </div>

            {/* Messages */}
            <Button 
              variant="ghost" 
              size="icon" 
              asChild 
              className="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl relative group"
            >
              <Link href="/messages">
                <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                {/* Message notification badge */}
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>

            {/* Profile */}
            <Button 
              variant="ghost" 
              size="icon" 
              asChild 
              className="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl p-1"
            >
              <Link href={`/profile/${profile.username}`}>
                <Avatar 
                  src={profile?.avatar_url || '/default-avatar.png'}
                  alt={profile?.username || 'User'}
                  size="sm"
                  className="h-8 w-8 ring-2 ring-transparent hover:ring-blue-500 transition-all duration-200"
                />
              </Link>
            </Button>

            {/* Mobile Menu */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </nav>
        </div>
      </header>

      {/* Modals */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
      />
    </>
  )
}