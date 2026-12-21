# AGENTS.md - Çalışma Kuralları ve Geliştirme Rehberi

## Temel Kurallar
1. **Zaman Algısı:** AI agent olarak çok hızlı çalışılır; gün/hafta tahminleri yapılmaz, kapsam küçültülmez. Projenin tamamı planlanır ve adım adım geliştirilir.
2. **Sade Dil:** Her adım sade ve net bir dille açıklanır.
3. **Teknik Sorumluluk:** Tüm teknik işler (kod yazma, yükleme, çalıştırma, hata düzeltme) agent tarafından üstlenilir.
4. **Gizlilik:** Şifreler ve API anahtarları asla koda veya GitHub'a konulmaz; `.env` dosyasında tutulur, `.env.example` paylaşılır.
5. **Kurs Alanları:** 
   - **Context (Bağlam):** System prompt, context engineering, hafıza ve Gemini AI Search grounding ile gerçek veri doğrulama.
   - **Action (Eylem):** Tool'lar, ajan mimarisi, bilet arama ve platform doğrulama araçları.
   - **Control (Kontrol):** Değerlendirme testleri (evaluation quiz), hata yönetimi ve gözlemlenebilirlik.
