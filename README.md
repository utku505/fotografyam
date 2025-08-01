# Fotoğraf Paylaşım Uygulaması

Instagram benzeri fotoğraf paylaşım uygulaması - Next.js 14 ve Supabase ile geliştirilmiştir.

## 🚀 Vercel ile Deployment

### Ön Gereksinimler

1. **Vercel Hesabı**: [vercel.com](https://vercel.com) üzerinden ücretsiz hesap oluşturun
2. **GitHub Repository**: Projenizi GitHub'a push edin
3. **Supabase Projesi**: [supabase.com](https://supabase.com) üzerinden proje oluşturun
4. **Domain**: `fotografyam.com` domain'iniz hazır olmalı

### Adım 1: GitHub'a Push

```bash
# Git repository'si oluşturun (henüz yoksa)
git init
git add .
git commit -m "Initial commit"

# GitHub'a push edin
git remote add origin https://github.com/KULLANICI_ADI/REPO_ADI.git
git branch -M main
git push -u origin main
```

### Adım 2: Vercel'e Deploy

1. [vercel.com](https://vercel.com) adresine gidin ve GitHub ile giriş yapın
2. "New Project" butonuna tıklayın
3. GitHub repository'nizi seçin
4. Framework olarak "Next.js" seçildiğinden emin olun
5. Environment Variables'ı ekleyin:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=https://fotografyam.com
NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET=photos
```

6. "Deploy" butonuna tıklayın

### Adım 3: Custom Domain Ekleme

1. Vercel dashboard'unda projenizi açın
2. "Settings" sekmesine gidin
3. "Domains" bölümünü bulun
4. "Add Domain" butonuna tıklayın
5. `fotografyam.com` ve `www.fotografyam.com` domain'lerini ekleyin
6. DNS ayarlarını yapın:

#### DNS Ayarları (Domain sağlayıcınızda)

```
# A Record
Name: @
Value: 76.76.19.61

# CNAME Record
Name: www
Value: cname.vercel-dns.com
```

### Adım 4: Supabase Konfigürasyonu

1. Supabase dashboard'unda projenizi açın
2. "Settings" > "API" bölümünden gerekli bilgileri alın:
   - Project URL
   - Anon key
   - Service role key
3. "Authentication" > "URL Configuration" bölümünde:
   - Site URL: `https://fotografyam.com`
   - Redirect URLs: `https://fotografyam.com/**`

### Adım 5: Environment Variables Güncelleme

1. Vercel dashboard'unda "Settings" > "Environment Variables"
2. Supabase bilgilerini güncelleyin
3. "Redeploy" yapın

## 🔧 Geliştirme

### Kurulum

```bash
# Bağımlılıkları yükleyin
npm install

# Environment variables'ı ayarlayın
cp .env.example .env.local
# .env.local dosyasını düzenleyin

# Geliştirme sunucusunu başlatın
npm run dev
```

### Komutlar

```bash
npm run dev          # Geliştirme sunucusu
npm run build        # Production build
npm run start        # Production sunucu
npm run lint         # ESLint kontrolü
npm run type-check   # TypeScript kontrolü
npm run format       # Prettier formatı
```

## 📁 Proje Yapısı

```
src/
├── app/                 # Next.js 14 App Router
│   ├── auth/           # Authentication sayfaları
│   ├── globals.css     # Global stiller
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Ana sayfa
├── components/         # React bileşenleri
│   ├── feed/          # Feed bileşenleri
│   ├── layout/        # Layout bileşenleri
│   ├── post/          # Post bileşenleri
│   ├── search/        # Arama bileşenleri
│   └── ui/            # UI bileşenleri
├── hooks/             # Custom hooks
├── lib/               # Utility fonksiyonları
└── types/             # TypeScript tipleri
```

## 🛠️ Teknoloji Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase
- **Database**: PostgreSQL (Supabase)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Deployment**: Vercel
- **State Management**: Zustand
- **Form Handling**: React Hook Form
- **UI Components**: Radix UI

## 🔐 Güvenlik

- Environment variables kullanımı
- Supabase Row Level Security (RLS)
- TypeScript type safety
- Input validation (Zod)
- HTTPS zorunluluğu

## 📱 Özellikler

- ✅ Kullanıcı kayıt/giriş sistemi
- ✅ Profil oluşturma ve düzenleme
- ✅ Fotoğraf yükleme ve paylaşma
- ✅ Feed sistemi
- ✅ Takip etme/takipçi sistemi
- ✅ Arama fonksiyonu
- ✅ Responsive tasarım
- ✅ Dark/Light mode

## 🚧 Gelecek Özellikler

- [ ] Gerçek zamanlı mesajlaşma
- [ ] Push bildirimleri
- [ ] Hikayeler (Stories)
- [ ] Beğeni ve yorum sistemi
- [ ] Keşfet sayfası
- [ ] Mobil uygulama (React Native)

## 📞 Destek

Sorularınız için GitHub Issues kullanabilirsiniz.

---

**Geliştirici**: Fotoğraf Paylaşım Ekibi  
**Versiyon**: 1.0.0  
**Son Güncelleme**: 2024