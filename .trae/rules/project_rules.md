# Fotoğraf Paylaşım Uygulaması - Proje Kuralları

## 🎯 Proje Genel Bilgileri

### Proje Adı
- **Ana Hedef**: Instagram benzeri fotoğraf paylaşım uygulaması
- **Platform Hedefi**: Web, iOS, Android
- **Gelecek Hedef**: App Store ve Play Store yayını

### Temel Özellikler
- Fotoğraf/video yükleme ve paylaşma
- Kullanıcı takip sistemi
- Gerçek zamanlı mesajlaşma
- Push bildirimleri
- Sosyal etkileşimler (beğeni, yorum)
- Hikayeler (Stories)
- Keşfet sayfası
- Profil yönetimi

## 🛠️ Teknoloji Stack'i

### Frontend & Mobil
```
✅ ZORUNLU TEKNOLOJILER:
- React Native + Expo (Mobil)
- Next.js 14+ (Web)
- TypeScript (Tüm projede)
- Tailwind CSS (Styling)
- React Hook Form (Form yönetimi)
- Zustand veya Redux Toolkit (State yönetimi)
```

### Backend & Veritabanı
```
✅ ZORUNLU TEKNOLOJILER:
- Supabase (Backend-as-a-Service)
- PostgreSQL (Ana veritabanı)
- Redis (Cache ve session)
- Cloudinary (Medya depolama)
- WebSocket (Gerçek zamanlı özellikler)
```

### DevOps & Deployment
```
✅ ZORUNLU ARAÇLAR:
- Vercel (Web deployment)
- Expo EAS (Mobil build & deployment)
- GitHub Actions (CI/CD)
- ESLint + Prettier (Code formatting)
- Husky (Git hooks)
```

## 📁 Proje Yapısı

### Monorepo Yapısı
```
photo-sharing-app/
├── apps/
│   ├── mobile/          # React Native + Expo
│   ├── web/             # Next.js
│   └── admin/           # Admin paneli
├── packages/
│   ├── shared/          # Ortak kod
│   ├── ui/              # UI komponentleri
│   ├── types/           # TypeScript tipleri
│   └── utils/           # Yardımcı fonksiyonlar
├── docs/                # Dokümantasyon
└── scripts/             # Build scriptleri
```

## 🎨 UI/UX Kuralları

### Design System
```
✅ ZORUNLU STANDARTLAR:
- Mobile-first yaklaşım
- Responsive design (320px - 2560px)
- Dark/Light mode desteği
- Accessibility (WCAG 2.1 AA)
- Consistent spacing (4px grid system)
- Typography scale (Tailwind default)
```

### Renk Paleti
```
✅ ANA RENKLER:
- Primary: #3B82F6 (Blue-500)
- Secondary: #8B5CF6 (Violet-500)
- Success: #10B981 (Emerald-500)
- Warning: #F59E0B (Amber-500)
- Error: #EF4444 (Red-500)
- Neutral: #6B7280 (Gray-500)
```

## 🔧 Geliştirme Kuralları

### Code Standards
```typescript
// ✅ ZORUNLU KURALLAR:

// 1. Dosya isimlendirme
// - Komponentler: PascalCase (UserProfile.tsx)
// - Hooks: camelCase (useUserData.ts)
// - Utils: camelCase (formatDate.ts)
// - Constants: UPPER_SNAKE_CASE (API_ENDPOINTS.ts)

// 2. Import sıralaması
// - React imports
// - Third-party libraries
// - Internal components
// - Types
// - Utils

// 3. Component yapısı
export const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  // 1. Hooks
  // 2. State
  // 3. Effects
  // 4. Handlers
  // 5. Render
};
```

### Git Workflow
```
✅ BRANCH STRATEGY:
- main: Production ready kod
- develop: Development branch
- feature/*: Yeni özellikler
- bugfix/*: Bug düzeltmeleri
- hotfix/*: Acil düzeltmeler

✅ COMMIT MESSAGES:
- feat: Yeni özellik
- fix: Bug düzeltmesi
- docs: Dokümantasyon
- style: Kod formatı
- refactor: Kod iyileştirmesi
- test: Test ekleme/düzeltme
- chore: Build/config değişiklikleri
```

## 🗄️ Veritabanı Kuralları

### Tablo İsimlendirme
```sql
-- ✅ ZORUNLU STANDARTLAR:
-- Tablo isimleri: snake_case, çoğul
-- Kolon isimleri: snake_case, tekil
-- Primary key: id (UUID)
-- Timestamps: created_at, updated_at
-- Soft delete: deleted_at

-- Örnek tablo yapısı:
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  profile_image_url TEXT,
  bio TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE
);
```

### İndeks Stratejisi
```sql
-- ✅ ZORUNLU İNDEKSLER:
-- Sık kullanılan sorgular için
-- Foreign key'ler için
-- Unique constraint'ler için
-- Search alanları için (GIN index)
```

## 🔐 Güvenlik Kuralları

### Authentication & Authorization
```
✅ ZORUNLU GÜVENLİK ÖNLEMLERİ:
- JWT token kullanımı
- Refresh token rotation
- Rate limiting (API endpoints)
- Input validation (Zod schema)
- SQL injection koruması
- XSS koruması
- CSRF koruması
- HTTPS zorunluluğu
```

### Veri Koruması
```
✅ GDPR/KVKK UYUMLULUĞU:
- Kullanıcı onayı sistemi
- Veri silme hakkı
- Veri taşınabilirliği
- Şifreleme (at rest & in transit)
- Audit logging
- Privacy policy
```

## 📱 Mobil Uygulama Kuralları

### Expo Konfigürasyonu
```json
{
  "expo": {
    "name": "PhotoShare",
    "slug": "photo-share-app",
    "version": "1.0.0",
    "platforms": ["ios", "android", "web"],
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "updates": {
      "fallbackToCacheTimeout": 0
    },
    "assetBundlePatterns": ["**/*"]
  }
}
```

### Performance Kuralları
```
✅ ZORUNLU OPTIMIZASYONLAR:
- Image lazy loading
- Virtual scrolling (büyük listeler)
- Memoization (React.memo, useMemo)
- Bundle splitting
- Code splitting
- Image compression
- Caching stratejisi
```

## 🧪 Test Kuralları

### Test Stratejisi
```
✅ ZORUNLU TESTLER:
- Unit tests: %80+ coverage
- Integration tests: API endpoints
- E2E tests: Critical user flows
- Visual regression tests
- Performance tests
- Security tests
```

### Test Araçları
```
✅ KULLANILACAK ARAÇLAR:
- Jest (Unit testing)
- React Testing Library
- Cypress (E2E testing)
- Storybook (Component testing)
- Lighthouse (Performance)
```

## 📊 Monitoring & Analytics

### Performans İzleme
```
✅ ZORUNLU METRİKLER:
- Core Web Vitals
- App crash rates
- API response times
- User engagement
- Error tracking
- Real User Monitoring (RUM)
```

### Analytics Araçları
```
✅ KULLANILACAK ARAÇLAR:
- Sentry (Error tracking)
- Mixpanel (User analytics)
- Google Analytics 4
- Vercel Analytics
- Supabase Analytics
```

## 🚀 Deployment Kuralları

### Environment Yönetimi
```
✅ ENVIRONMENT'LAR:
- development: Local geliştirme
- staging: Test ortamı
- production: Canlı ortam

✅ ENV VARIABLES:
- Tüm secret'lar environment variables
- .env.example dosyası zorunlu
- Staging ve production ayrı config
```

### CI/CD Pipeline
```yaml
# ✅ ZORUNLU PIPELINE AŞAMALARI:
# 1. Code quality checks (ESLint, Prettier)
# 2. Type checking (TypeScript)
# 3. Unit tests
# 4. Build verification
# 5. Security scanning
# 6. Deployment
```

## 📚 Dokümantasyon Kuralları

### Zorunlu Dokümantasyon
```
✅ OLUŞTURULMASI GEREKEN DÖKÜMANLAR:
- README.md (Kurulum ve kullanım)
- API Documentation (OpenAPI/Swagger)
- Component Documentation (Storybook)
- Architecture Decision Records (ADR)
- Deployment Guide
- Contributing Guidelines
```

### Code Documentation
```typescript
// ✅ ZORUNLU COMMENT STANDARTLARI:

/**
 * Kullanıcı profilini güncelleyen hook
 * @param userId - Güncellenecek kullanıcının ID'si
 * @returns Kullanıcı verisi ve güncelleme fonksiyonu
 * @example
 * const { user, updateUser } = useUserProfile('123');
 */
export const useUserProfile = (userId: string) => {
  // Implementation
};
```

## 🎯 Geliştirme Aşamaları

### Faz 1: MVP (2-3 ay)
```
✅ TEMEL ÖZELLİKLER:
- [ ] Kullanıcı kayıt/giriş sistemi
- [ ] Profil oluşturma ve düzenleme
- [ ] Fotoğraf yükleme ve paylaşma
- [ ] Basit feed sistemi
- [ ] Takip etme/takipçi sistemi
- [ ] Temel arama
```

### Faz 2: Sosyal Özellikler (2-3 ay)
```
✅ GELİŞMİŞ ÖZELLİKLER:
- [ ] Gerçek zamanlı mesajlaşma
- [ ] Push bildirimleri
- [ ] Hikayeler (Stories)
- [ ] Beğeni ve yorum sistemi
- [ ] Gelişmiş profil özellikleri
- [ ] Keşfet sayfası
```

### Faz 3: İleri Özellikler (3-4 ay)
```
✅ PREMIUM ÖZELLİKLER:
- [ ] AI destekli fotoğraf etiketleme
- [ ] AR filtreler
- [ ] Canlı yayın
- [ ] E-ticaret entegrasyonu
- [ ] Gelişmiş analytics
- [ ] Admin paneli
```

## ⚠️ Kritik Kurallar

### ASLA YAPILMAMASI GEREKENLER
```
❌ YASAK UYGULAMALAR:
- Hardcoded secret'lar
- Console.log production'da
- Inline styles (Tailwind hariç)
- Any type kullanımı
- Unhandled promise rejections
- Memory leaks
- Unoptimized images
- Missing error boundaries
```

### MUTLAKA YAPILMASI GEREKENLER
```
✅ ZORUNLU UYGULAMALAR:
- Code review her PR için
- Type safety %100
- Error handling her async operation
- Loading states tüm UI'da
- Responsive design test
- Accessibility test
- Performance budget kontrolü
- Security audit
```

## 🔄 Sürekli İyileştirme

### Haftalık Kontroller
```
✅ HER HAFTA KONTROL EDİLECEKLER:
- Performance metrics
- Error rates
- User feedback
- Code quality metrics
- Security vulnerabilities
- Dependency updates
```

### Aylık Değerlendirme
```
✅ HER AY DEĞERLENDİRİLECEKLER:
- Architecture decisions
- Technology stack updates
- User experience improvements
- Feature prioritization
- Team productivity
- Technical debt
```

---

**Son Güncelleme**: 2024
**Versiyon**: 1.0
**Sorumlu**: Development Team

> Bu kurallar projenin başarısı için kritiktir. Tüm team üyeleri bu kurallara uymakla yükümlüdür.