import { Database } from './database'

// Database types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Post = Database['public']['Tables']['posts']['Row']
export type Like = Database['public']['Tables']['likes']['Row']
export type Comment = Database['public']['Tables']['comments']['Row']
export type Follow = Database['public']['Tables']['follows']['Row']
export type Notification = Database['public']['Tables']['notifications']['Row']

// Extended types with relations
export interface PostWithProfile extends Post {
  profiles: Profile
  is_liked?: boolean
  user_like_id?: string | null
}

export interface CommentWithProfile extends Comment {
  profiles: Profile
  replies?: CommentWithProfile[]
  is_liked?: boolean
}

export interface NotificationWithProfile extends Notification {
  related_user?: Profile
  related_post?: Post
}

// Form types
export interface CreatePostData {
  caption?: string
  image: File
  location?: string
  alt_text?: string
}

export interface UpdateProfileData {
  username?: string
  full_name?: string
  bio?: string
  website?: string
  avatar?: File
  is_private?: boolean
}

export interface CreateCommentData {
  content: string
  post_id: string
  parent_id?: string
}

// UI types
export interface UploadProgress {
  progress: number
  status: 'idle' | 'uploading' | 'success' | 'error'
  error?: string
}

export interface FeedFilters {
  following_only?: boolean
  location?: string
  date_range?: {
    start: Date
    end: Date
  }
}

export interface SearchFilters {
  type: 'users' | 'posts' | 'hashtags'
  query: string
  location?: string
}

// API Response types
export interface ApiResponse<T = unknown> {
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  has_more: boolean
  next_cursor?: string
}

// Auth types
export interface AuthUser {
  id: string
  email: string
  profile?: Profile
}

// Theme types
export type Theme = 'light' | 'dark' | 'system'

// Navigation types
export interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: number
  isActive?: boolean
}

// Modal types
export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  description?: string
  children: React.ReactNode
}

// Image types
export interface ImageDimensions {
  width: number
  height: number
}

export interface ProcessedImage {
  file: File
  preview: string
  dimensions: ImageDimensions
  size: number
}

// Error types
export interface AppError {
  code: string
  message: string
  details?: unknown
}

// Analytics types
export interface AnalyticsEvent {
  name: string
  properties?: Record<string, unknown>
  user_id?: string
}

// Real-time types
export interface RealtimePayload<T = unknown> {
  eventType: 'INSERT' | 'UPDATE' | 'DELETE'
  new: T
  old: T
  schema: string
  table: string
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}