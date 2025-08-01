'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { Avatar } from '@/components/ui/avatar'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Array<{ id: string; username: string; full_name?: string; avatar_url?: string }>>([])

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    setLoading(true)
    try {
      // TODO: Implement search functionality
      // const { data } = await supabase
      //   .from('profiles')
      //   .select('*')
      //   .or(`username.ilike.%${searchQuery}%,full_name.ilike.%${searchQuery}%`)
      //   .limit(10)
      
      // setResults(data || [])
      setResults([])
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    handleSearch(value)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Ara"
      className="max-w-md"
    >
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Kullanıcı ara..."
            value={query}
            onChange={handleInputChange}
            className="pl-10"
            autoFocus
          />
        </div>

        <div className="max-h-96 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center py-8">
              <LoadingSpinner size="md" />
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-2">
              {results.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                  onClick={() => {
                    // TODO: Navigate to user profile
                    onClose()
                  }}
                >
                  <Avatar
                    src={user.avatar_url}
                    alt={user.username}
                    size="md"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {user.username}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      {user.full_name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : query.trim() ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              Sonuç bulunamadı
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              Aramaya başlamak için yazmaya başlayın
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}