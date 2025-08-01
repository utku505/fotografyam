'use client'

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from './use-toast'

interface LikePostParams {
  postId: string
  isLiked: boolean
}

async function toggleLike({ postId, isLiked }: LikePostParams, userId: string) {
  if (isLiked) {
    // Unlike the post
    const { error: deleteError } = await supabase
      .from('likes')
      .delete()
      .eq('post_id', postId)
      .eq('user_id', userId)

    if (deleteError) throw deleteError

    // Decrement likes count
    const { error: updateError } = await supabase
      .rpc('decrement_likes_count', { post_id: postId })

    if (updateError) throw updateError

    return { action: 'unliked' }
  } else {
    // Like the post
    const { error: insertError } = await supabase
      .from('likes')
      .insert({
        post_id: postId,
        user_id: userId,
      })

    if (insertError) throw insertError

    // Increment likes count
    const { error: updateError } = await supabase
      .rpc('increment_likes_count', { post_id: postId })

    if (updateError) throw updateError

    return { action: 'liked' }
  }
}

export function useLikePost() {
  const { user } = useAuth()
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [isLiking, setIsLiking] = useState(false)

  const mutation = useMutation({
    mutationFn: (params: LikePostParams) => {
      if (!user) throw new Error('User not authenticated')
      return toggleLike(params, user.id)
    },
    onMutate: async ({ postId, isLiked }) => {
      setIsLiking(true)
      
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['feed'] })
      await queryClient.cancelQueries({ queryKey: ['post', postId] })

      // Snapshot the previous value
      const previousFeedData = queryClient.getQueryData(['feed', user?.id])
      const previousPostData = queryClient.getQueryData(['post', postId])

      // Optimistically update the feed
      queryClient.setQueryData(['feed', user?.id], (old: unknown) => {
        if (!old || typeof old !== 'object') return old
        const feedData = old as { pages: Array<{ posts: Array<{ id: string; is_liked: boolean; likes_count: number }> }> }
        
        return {
          ...feedData,
          pages: feedData.pages.map((page) => ({
            ...page,
            posts: page.posts.map((post) => {
              if (post.id === postId) {
                return {
                  ...post,
                  is_liked: !isLiked,
                  likes_count: isLiked ? post.likes_count - 1 : post.likes_count + 1,
                }
              }
              return post
            }),
          })),
        }
      })

      // Optimistically update the individual post
      queryClient.setQueryData(['post', postId], (old: unknown) => {
        if (!old || typeof old !== 'object') return old
        const postData = old as { is_liked: boolean; likes_count: number }
        
        return {
          ...postData,
          is_liked: !isLiked,
          likes_count: isLiked ? postData.likes_count - 1 : postData.likes_count + 1,
        }
      })

      return { previousFeedData, previousPostData }
    },
    onError: (error, variables, context) => {
      // Rollback optimistic updates
      if (context?.previousFeedData) {
        queryClient.setQueryData(['feed', user?.id], context.previousFeedData)
      }
      if (context?.previousPostData) {
        queryClient.setQueryData(['post', variables.postId], context.previousPostData)
      }
      
      console.error('Error toggling like:', error)
      toast({
        title: 'Hata',
        description: 'Beğeni işlemi sırasında bir hata oluştu.',
        variant: 'destructive',
      })
    },
    onSuccess: (data) => {
      // Create notification for the post owner
      if (data.action === 'liked' && user) {
        // Note: This would typically be handled by a database trigger or background job
        // For now, we'll just invalidate queries to refetch fresh data
        queryClient.invalidateQueries({ queryKey: ['notifications'] })
      }
    },
    onSettled: () => {
      setIsLiking(false)
      // Refetch to ensure we have the latest data
      queryClient.invalidateQueries({ queryKey: ['feed'] })
    },
  })

  const likePost = async (postId: string, isLiked: boolean) => {
    if (!user) {
      toast({
        title: 'Giriş Gerekli',
        description: 'Beğenmek için giriş yapmalısınız.',
        variant: 'destructive',
      })
      return
    }

    mutation.mutate({ postId, isLiked })
  }

  return {
    likePost,
    isLiking: isLiking || mutation.isPending,
    error: mutation.error,
  }
}