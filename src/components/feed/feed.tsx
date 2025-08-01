'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useInfiniteQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { PostWithProfile } from '@/types'
import { PostCard } from '@/components/post/post-card'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import { useInView } from 'react-intersection-observer'

const POSTS_PER_PAGE = 10

interface FeedResponse {
  posts: PostWithProfile[]
  nextCursor: string | null
}

async function fetchFeedPosts(
  pageParam: string | null,
  userId: string
): Promise<FeedResponse> {
  let query = supabase
    .from('posts')
    .select(`
      *,
      profiles!posts_user_id_fkey (
        id,
        username,
        full_name,
        avatar_url,
        is_verified
      ),
      likes!left (
        id,
        user_id
      )
    `)
    .eq('is_archived', false)
    .order('created_at', { ascending: false })
    .limit(POSTS_PER_PAGE)

  if (pageParam) {
    query = query.lt('created_at', pageParam)
  }

  const { data: posts, error } = await query

  if (error) throw error

  // Transform posts to include like status
  const transformedPosts: PostWithProfile[] = posts.map((post) => ({
    ...post,
    profiles: Array.isArray(post.profiles) ? post.profiles[0] : post.profiles,
    is_liked: Array.isArray(post.likes) 
      ? post.likes.some((like: { user_id: string }) => like.user_id === userId)
      : false,
    user_like_id: Array.isArray(post.likes)
      ? post.likes.find((like: { user_id: string; id: string }) => like.user_id === userId)?.id || null
      : null,
  }))

  const nextCursor = transformedPosts.length === POSTS_PER_PAGE 
    ? transformedPosts[transformedPosts.length - 1].created_at 
    : null

  return {
    posts: transformedPosts,
    nextCursor,
  }
}

export function Feed() {
  const { user } = useAuth()
  const { ref, inView } = useInView()
  const [posts, setPosts] = useState<PostWithProfile[]>([])

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
    refetch,
  } = useInfiniteQuery<FeedResponse, Error>({
    queryKey: ['feed', user?.id],
    queryFn: ({ pageParam }) => fetchFeedPosts(pageParam as string | null, user?.id || ''),
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    initialPageParam: null,
    enabled: !!user,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })

  // Flatten posts from all pages
  useEffect(() => {
    if (data) {
      const allPosts = data.pages.flatMap((page) => (page as FeedResponse).posts)
      setPosts(allPosts)
    }
  }, [data])

  // Auto-fetch next page when in view
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  // Real-time updates for new posts
  useEffect(() => {
    if (!user) return

    const channel = supabase
      .channel('feed-posts')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'posts',
        },
        () => {
          // Refetch feed when new posts are added
          refetch()
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'posts',
        },
        () => {
          // Refetch feed when posts are updated
          refetch()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user, refetch])

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <p className="text-muted-foreground">Gönderiler yüklenirken bir hata oluştu.</p>
        <Button onClick={() => refetch()} variant="outline">
          Tekrar Dene
        </Button>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold">Henüz gönderi yok</h3>
          <p className="text-muted-foreground">
            Takip ettiğin kişilerden henüz gönderi yok. Keşfet sekmesinden yeni kişiler bulabilirsin.
          </p>
        </div>
        <Button asChild>
          <Link href="/explore">Keşfet</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {/* Loading indicator for infinite scroll */}
      {hasNextPage && (
        <div ref={ref} className="flex justify-center py-4">
          {isFetchingNextPage && <LoadingSpinner />}
        </div>
      )}

      {/* End of feed message */}
      {!hasNextPage && posts.length > 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Tüm gönderileri gördün! 🎉</p>
        </div>
      )}
    </div>
  )
}