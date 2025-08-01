'use client'

import { useState, useRef } from 'react'
import { X, Upload, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { supabase, uploadFile, getPublicUrl } from '@/lib/supabase'
import { compressImage, generateId } from '@/lib/utils'
import Image from 'next/image'

interface CreatePostModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
  const { user, profile } = useAuth()
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [location, setLocation] = useState('')
  const [altText, setAltText] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  const handleFileSelect = async (eventOrFile: React.ChangeEvent<HTMLInputElement> | File) => {
    const file = eventOrFile instanceof File ? eventOrFile : eventOrFile.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Geçersiz dosya',
        description: 'Lütfen bir resim dosyası seçin.',
        variant: 'destructive',
      })
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: 'Dosya çok büyük',
        description: 'Resim dosyası 10MB\'dan küçük olmalıdır.',
        variant: 'destructive',
      })
      return
    }

    try {
      // Compress image
      const compressedFile = await compressImage(file)
      setSelectedFile(compressedFile)
      
      // Create preview
      const preview = URL.createObjectURL(compressedFile)
      setPreviewUrl(preview)
    } catch (error) {
      console.error('Error processing image:', error)
      toast({
        title: 'Hata',
        description: 'Resim işlenirken bir hata oluştu.',
        variant: 'destructive',
      })
    }
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    
    if (!user || !profile || !selectedFile) return

    setIsUploading(true)

    try {
      // Upload image to Supabase Storage
      const fileExt = selectedFile.name.split('.').pop()
      const fileName = `${generateId()}.${fileExt}`
      const filePath = `posts/${user.id}/${fileName}`

      await uploadFile('posts', filePath, selectedFile)
      const imageUrl = getPublicUrl('posts', filePath)

      // Create post in database
      const { error: postError } = await supabase
        .from('posts')
        .insert({
          user_id: user.id,
          caption: caption.trim() || null,
          image_url: imageUrl,
          image_alt: altText.trim() || null,
          location: location.trim() || null,
        })

      if (postError) throw postError

      // Update user's posts count
      await supabase
        .rpc('increment_posts_count', { user_id: user.id })

      toast({
        title: 'Başarılı!',
        description: 'Gönderiniz paylaşıldı.',
      })

      // Reset form and close modal
      handleClose()
    } catch (error) {
      console.error('Error creating post:', error)
      toast({
        title: 'Hata',
        description: 'Gönderi paylaşılırken bir hata oluştu.',
        variant: 'destructive',
      })
    } finally {
      setIsUploading(false)
    }
  }

  const handleClose = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setSelectedFile(null)
    setPreviewUrl(null)
    setCaption('')
    setLocation('')
    setAltText('')
    setIsUploading(false)
    onClose()
  }

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    const file = event.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Yeni gönderi oluştur">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload */}
        {!selectedFile ? (
          <div
            className="upload-area"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="flex flex-col items-center space-y-4">
              <ImageIcon className="h-12 w-12 text-muted-foreground" />
              <div className="text-center">
                <p className="text-lg font-medium">Fotoğraf seç</p>
                <p className="text-sm text-muted-foreground">
                  Bilgisayarından sürükle bırak veya tıkla
                </p>
              </div>
              <Button type="button" variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Dosya Seç
              </Button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Image Preview */}
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
              <Image
                src={previewUrl!}
                alt="Preview"
                fill
                className="object-cover"
              />
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="absolute top-2 right-2"
                onClick={() => {
                  if (previewUrl) URL.revokeObjectURL(previewUrl)
                  setSelectedFile(null)
                  setPreviewUrl(null)
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Caption */}
            <div className="space-y-2">
              <Label htmlFor="caption">Açıklama</Label>
              <Textarea
                id="caption"
                placeholder="Açıklama yazın..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={3}
                maxLength={2200}
              />
              <p className="text-xs text-muted-foreground text-right">
                {caption.length}/2200
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Konum</Label>
              <Input
                id="location"
                placeholder="Konum ekle"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                maxLength={100}
              />
            </div>

            {/* Alt Text */}
            <div className="space-y-2">
              <Label htmlFor="altText">Alt metin</Label>
              <Input
                id="altText"
                placeholder="Görme engelliler için açıklama"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                maxLength={200}
              />
              <p className="text-xs text-muted-foreground">
                Alt metin, görme engelli kişilerin gönderinizi anlamasına yardımcı olur.
              </p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end space-x-3">
          <Button type="button" variant="outline" onClick={handleClose}>
            İptal
          </Button>
          <Button
            type="submit"
            disabled={!selectedFile || isUploading}
            loading={isUploading}
          >
            {isUploading ? 'Paylaşılıyor...' : 'Paylaş'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}