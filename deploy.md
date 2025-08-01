# 🚀 Vercel Deployment Rehberi - fotografyam.com

## Hızlı Deployment Adımları

### 1. GitHub'a Push

```bash
# Tüm değişiklikleri commit edin
git add .
git commit -m "Production ready for fotografyam.com"
git push origin main
```

### 2. Vercel CLI ile Deploy (Önerilen)

```bash
# Vercel CLI'yi yükleyin
npm i -g vercel

# Vercel'e login olun
vercel login

# İlk deployment
vercel

# Production deployment
vercel --prod
```

### 3. Vercel Dashboard ile Deploy

1. [vercel.com](https://vercel.com) adresine gidin
2. "New Project" → GitHub repository'nizi seçin
3. Environment Variables ekleyin:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_APP_URL=https://fotografyam.com
NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET=photos
```

4. "Deploy" butonuna tıklayın

### 4. Custom Domain Ayarları

#### Vercel'de Domain Ekleme:
1. Project Settings → Domains
2. "Add Domain" → `fotografyam.com` ekleyin
3. "Add Domain" → `www.fotografyam.com` ekleyin

#### DNS Ayarları (Domain sağlayıcınızda):

```
# A Record
Type: A
Name: @
Value: 76.76.19.61
TTL: 3600

# CNAME Record
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

### 5. Supabase Production Ayarları

1. Supabase Dashboard → Settings → API
2. URL ve Keys'leri kopyalayın
3. Authentication → URL Configuration:
   - Site URL: `https://fotografyam.com`
   - Redirect URLs: `https://fotografyam.com/**`

### 6. SSL Sertifikası

Vercel otomatik olarak Let's Encrypt SSL sertifikası sağlar. Domain eklendikten sonra 24 saat içinde aktif olur.

## Kontrol Listesi

- [ ] GitHub repository güncel
- [ ] Environment variables ayarlandı
- [ ] Supabase production ayarları yapıldı
- [ ] Domain DNS ayarları yapıldı
- [ ] SSL sertifikası aktif
- [ ] Site erişilebilir: https://fotografyam.com
- [ ] www redirect çalışıyor: https://www.fotografyam.com

## Sorun Giderme

### Domain Bağlanmıyor
- DNS ayarlarının yayılması 24-48 saat sürebilir
- `dig fotografyam.com` komutu ile DNS kontrolü yapın

### Build Hatası
- `npm run build` komutu ile local'de test edin
- TypeScript hatalarını düzeltin
- Environment variables'ı kontrol edin

### Supabase Bağlantı Hatası
- URL ve key'lerin doğruluğunu kontrol edin
- CORS ayarlarını kontrol edin
- Network sekmesinde API çağrılarını inceleyin

## Monitoring

### Vercel Analytics
```
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your_analytics_id
```

### Google Analytics
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Sentry Error Tracking
```
NEXT_PUBLIC_SENTRY_DSN=https://your-sentry-dsn
```

## Güncelleme Süreci

1. Değişiklikleri GitHub'a push edin
2. Vercel otomatik olarak yeniden deploy eder
3. Preview URL'de test edin
4. Production'a promote edin

---

**Not**: Bu rehber fotografyam.com domain'i için özelleştirilmiştir. Farklı domain kullanıyorsanız ilgili yerleri değiştirin.