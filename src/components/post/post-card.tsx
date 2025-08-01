'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'
import { PostWithProfile } from '@/types'
import { useAuth } from '@/hooks/use-auth'
import { formatDate, formatNumber } from '@/lib/utils'
import { useLikePost } from '@/hooks/use-like-post'
import { cn } from '@/lib/utils'

interface PostCardProps {
  post: PostWithProfile
}

export function PostCard({ post }: PostCardProps) {
  const { user } = useAuth()
  const [showFullCaption, setShowFullCaption] = useState(false)
  const { likePost, isLiking } = useLikePost()

  const handleLike = async () => {
    if (!user || isLiking) return
    await likePost(post.id, post.is_liked || false)
  }

  const captionText = post.caption || ''
  const shouldTruncate = captionText.length > 150
  const displayCaption = shouldTruncate && !showFullCaption 
    ? captionText.slice(0, 150) + '...' 
    : captionText

  return (
    <article className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <Link href={`/profile/${post.profiles.username}`}>
            <Avatar
              src={post.profiles.avatar_url}
              alt={post.profiles.full_name || post.profiles.username}
              size="md"
            />
          </Link>
          <div className="flex flex-col">
            <Link 
              href={`/profile/${post.profiles.username}`}
              className="flex items-center space-x-1 hover:underline"
            >
              <span className="font-semibold text-sm">
                {post.profiles.username}
              </span>
              {post.profiles.is_verified && (
                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </Link>
            {post.location && (
              <span className="text-xs text-muted-foreground">
                {post.location}
              </span>
            )}
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>

      {/* Image */}
      <div className="relative aspect-square">
        <Image
          src={post.image_url}
          alt={post.image_alt || 'Post image'}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
      </div>

      {/* Actions */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLike}
              disabled={isLiking}
              className="p-0 h-auto hover:bg-transparent"
            >
              <Heart
                className={cn(
                  'h-6 w-6 transition-colors',
                  post.is_liked
                    ? 'fill-red-500 text-red-500'
                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-500'
                )}
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="p-0 h-auto hover:bg-transparent"
              asChild
            >
              <Link href={`/post/${post.id}`}>
                <MessageCircle className="h-6 w-6 text-gray-700 dark:text-gray-300 hover:text-gray-500" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="p-0 h-auto hover:bg-transparent"
            >
              <Send className="h-6 w-6 text-gray-700 dark:text-gray-300 hover:text-gray-500" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="p-0 h-auto hover:bg-transparent"
          >
            <Bookmark className="h-6 w-6 text-gray-700 dark:text-gray-300 hover:text-gray-500" />
          </Button>
        </div>

        {/* Likes count */}
        {post.likes_count > 0 && (
          <div className="font-semibold text-sm">
            {formatNumber(post.likes_count)} beğeni
          </div>
        )}

        {/* Caption */}
        {post.caption && (
          <div className="text-sm">
            <Link 
              href={`/profile/${post.profiles.username}`}
              className="font-semibold hover:underline mr-2"
            >
              {post.profiles.username}
            </Link>
            <span className="text-gray-700 dark:text-gray-300">
              {displayCaption}
            </span>
            {shouldTruncate && (
              <button
                onClick={() => setShowFullCaption(!showFullCaption)}
                className="text-muted-foreground hover:text-foreground ml-1"
              >
                {showFullCaption ? 'daha az' : 'daha fazla'}
              </button>
            )}
          </div>
        )}

        {/* Comments count */}
        {post.comments_count > 0 && (
          <Link 
            href={`/post/${post.id}`}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            {formatNumber(post.comments_count)} yorumun tümünü gör
          </Link>
        )}

        {/* Timestamp */}
        <div className="text-xs text-muted-foreground">
          {formatDate(post.created_at)}
        </div>
      </div>
    </article>
  )
}