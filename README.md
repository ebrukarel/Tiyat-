# İstanbul Anadolu Yakası Tiyatro Ajanı (Anatolian Side Theater Agent)

## Projenin Ne Yaptığı
İstanbul Anadolu Yakası'nın 4 ilçesindeki (**Kadıköy, Ataşehir, Üsküdar, Ümraniye**) faal sahnelerde oynanan güncel yetişkin tiyatro oyunlarını tarayan, kapalı/inşaat halindeki sahneleri (örneğin Haldun Taner Sahnesi) kesinlikle dışarıda bırakan, oyun ile tiyatro topluluğu ilişkilerini hatasız eşleştiren, fiyat karşılaştırması yapan ve doğrulanmış platform bilgilerini sunan uzman bir yapay zekâ veri toplama ve doğrulama ajanlı web uygulamasıdır.

## Tek Bir Komutla Nasıl Başlatılır?
Projeyi tek bir komutla yerel ortamınızda başlatabilirsiniz:
```bash
npm run dev
```
Tarayıcınızda açılan ekranda Anadolu Yakası oyunlarını listeleyebilir, ilçelere göre filtreleyebilir ve Değerlendirme Testi ile ajanın performansını test edebilirsiniz.

## Kullanılan Kurs Konuları ve Nerede Kullanıldıkları
1. **Context (Bağlam):**
   - **Nerede Kullanıldı?**: `server.ts` içinde `system_instruction` ve coğrafi/sanatsal kısıtlama kurallarının tanımlandığı backend katmanında. Ajan, bu bağlam mühendisliği sayesinde yalnızca Anadolu Yakası'ndaki faal sahneleri ve yetişkin oyunlarını filtreler.
2. **Action (Eylem):**
   - **Nerede Kullanıldı?**: `server.ts` içerisindeki veri arama, filtreleme, topluluk-oyun eşleştirme ve platform doğrulama araçlarında. Ön yüzde ise kullanıcı sorgularını işleyen etkileşimli ajan motorunda.
3. **Control (Kontrol):**
   - **Nerede Kullanıldı?**: `src/App.tsx` ve `server.ts` içerisindeki **Değerlendirme Testi (Evaluation Quiz)** modülünde. Ajanın kurallara (ilçeler, yaş kısıtı, fiyat optimizasyonu) uyumu puanlı test sorularıyla denetlenir ve doğrulanır.

## Uygulama Demo Özeti (Brag / Video Demo Kılavuzu)
- **Canlı Ön Yüz**: Kadıköy, Ataşehir, Üsküdar ve Ümraniye sekmeleriyle anında filtreleme.
- **Doğrulanmış Liste**: Moda Sahnesi, DasDas, CKM, Bağlarbaşı, Müze Gazhane ve Ümraniye sahnelerindeki yetişkin oyunları.
- **Değerlendirme Modu**: 4 soruluk kural uyum testi ve anlık skor hesabı.
