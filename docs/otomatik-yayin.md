# Otomatik yayın

Ali videoları elle yüklemiyor. Yayın bu sistemle yapılır:

1. Bölüm bitince (render + kapak hazır, kontak sayfasına bakıldı) `animasyonlar/<ad>.yayin.json` yazılır, `"onay": true`.
2. Her gün İstanbul saatiyle 17:43'te **zamanlanmış görev** (`trig_01Ua2XeLuiYqFwyZZueAmbMp`) kurulumun
   yapıldığı Claude oturumunu uyandırır (vidIQ bağlantısı ve repo o oturumda var; yeni açılan oturumlara
   bağlayıcı aktarılamıyor). Oturum bu dosyadaki "Oturum talimatı"nı uygular: kuyruktan sıradakini render eder, vidIQ üzerinden YouTube Shorts ve
   Instagram Reels'e yükler, `yayinlar.csv`'ye yazar, `main`'e pushlar.
3. Kural: **platform başına günde en fazla 1 yeni video.** Kuyrukta 5 video varsa 5 güne yayılır.

## `<ad>.yayin.json`

```json
{
  "ad": "hys-13-dogu",
  "onay": true,                       // false → kuyrukta bekler, yayınlanmaz
  "zaman": "2026-11-20T18:00:00+03:00", // isteğe bağlı: bu andan önce yayınlanmaz; null = ilk boş gün
  "kapak": "gizem",                   // <ad>.kapak.json içindeki varyant; 0. kareye gömülür
  "youtube":   { "baslik": "...", "aciklama": "... #harita", "etiketler": ["harita"], "gizlilik": "public", "kategori": 27,
                 "sabitYorum": "..." },
  "instagram": { "aciklama": "... #harita", "aiEtiketi": true },
  "yayinlandi": { "youtube": { "url": "...", "tarih": "2026-11-20" } }   // araç doldurur
}
```

Bir platformu atlamak için o anahtarı (`youtube` / `instagram`) dosyadan çıkar.
**TikTok (Ali, 17 Kas: "YouTube, Instagram ve TikTok için kendin her şeyini yap ve kendin paylaş"):** her yeni bölümün
yayin.json'una `tiktok` nesnesi eklenir: `{ "aciklama": ..., "gizlilik": "PUBLIC_TO_EVERYONE", "yorum": true, "aiEtiketi": true, "muzikOnay": true }`.
Bu değerler Ali'nin kalıcı seçimidir (herkese açık, yorumlar açık, AI etiketi, müzik kullanım onayı: videolarda telifli müzik yok,
sesler kodla sentezlenir). Yükleme: `vidiq_social_post_draft_create` TIKTOK hedefiyle (`privacyLevel`, `allowComment`,
`isAiGenerated`, `musicUsageConfirmed`) → `vidiq_social_post_publish`. TikTok hesabı vidIQ'da bağlı değilse (`vidiq_social_account_list`
boş) TikTok adımını atla ve raporda "TikTok bağlı değil" de; öge kuyrukta kalır, hesap bağlanınca ertesi tur yayınlar.
Tekrar kontrolü: vidIQ'da TikTok listesi yoksa `vidiq_tiktok_profile_videos` ile (kredi varsa) ya da `yayinlar.csv`'deki satırla.

## Instagram deneme reels (trial)

Ali (26 Ara 2026): tutmayan videoya farklı kurguyla ikinci şans. Deneme reel takipçilere ve profile çıkmaz, takipçi olmayanlara gösterilir.

- `"instagram": { "aciklama": …, "aiEtiketi": true, "deneme": "MANUAL" }`. Dosyada `youtube` / `tiktok` anahtarı olmaz (oralara kopya yok).
- Taslakta Instagram hedefine `trialParams: { graduationStrategy: "MANUAL" }` eklenir. Günlük yayının yanında çıkar, günde en fazla 1.
- **Kopya değil yeni kurgu:** bir videodan en fazla 2 sürüm; giriş, sahneler, anlatım ve açıklama farklı; sürümler arasında en az 1 gün.
  Aynı konu yayında diye atlanmaz (aşağıdaki adım 0'ın istisnası); sadece **aynı sürüm** varsa (açıklamanın ilk satırı aynı) yüklenmez.
- **Karar, 48 saat sonra** (`vidiq_instagram_my_post_analytics`): `skipRate` ≤ 30 ve `avgWatchedPct` ≥ 50 ise Ali'ye "herkesle paylaş" önerilir
  (uygulamadan elle: Reel → İstatistikler → Herkesle paylaş). Eşikler, 100 binden çok izlenen 9 videonun aralığı (25 Ara 2026).
  Sürümler izlenmeyle değil bu iki oranla karşılaştırılır.
- Geçen çok (`skipRate` yüksek) → girişi değiştir. Geçen normal, izlenen kısım düşük → kısalt.

## Komutlar

```bash
npm run yayin                              # kuyruk durumu
npm run yayin -- durum --json              # oturumun okuduğu hali
npm run yayin -- hazirla hys-12-bati       # tts → check → render → kapak gömme → out/<ad>/yukle.json
npm run yayin -- kaydet hys-12-bati instagram https://www.instagram.com/reel/...
```

## Hesaplar (vidIQ)

| Platform | platformAccountId | Hesap |
| --- | --- | --- |
| YouTube | `UC7kBWHh-RPkkY7LGZVxy7Zw` | @haritayalansoyler |
| Instagram | `40458087940456318` | @haritayalansoyler |
| TikTok | `_000_eEQ0EFhG-W1GpGpV-36GbNK4Ff5d2Ke` | Harita Yalan Söyler (17 Kas'ta bağlandı) |

`vidiq_social_account_list` ile doğrula; `canPublish: false` ise yayınlama, raporda yeniden bağlama iste.

## Oturum talimatı (zamanlanmış oturum bunu adım adım uygular)

Onay: Ali (16 Kasım 2026) "asla kendim yükleme yapmak istemiyorum, otomatik yüklensin" dedi.
`"onay": true` olan bir kuyruk ögesi, içindeki başlık/açıklama/gizlilik/AI etiketiyle yayınlanmaya
**onaylıdır**; ayrıca soru sorma. Kuyrukta olmayan, `onay: false` olan ya da dosyadaki metinden
farklı bir şey yayınlama. Metni değiştirme, uydurma.

1. `git fetch origin main && git checkout main && git merge --ff-only origin/main`
2. `npm run yayin -- durum --json` → `bugunYapilacak` boşsa "bugün yayın yok" de ve bitir.
3. Her `{ad, platform}` için (aynı `ad` ise hazırlığı bir kez yap):
   0. **TEKRAR YÜKLEME YASAK — önce platforma bak.** `yayinlar.csv` eksik olabilir (16 Kasım'da hys-01, 02, 09, 12
      platformda vardı ama kayıtta yoktu). Her yüklemeden önce:
      - YouTube (ücretsiz, vidIQ kredisi harcamaz): `curl -sS "https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=UC7kBWHh-RPkkY7LGZVxy7Zw&order=date&maxResults=50&type=video"`
        (yedek: `vidiq_user_videos`, 5 kredi; krediler 16 Kas'ta bitti)
      - Instagram: `vidiq_instagram_my_post_analytics (Instagram hesabı 40458087940456318, son gönderiler; eski owner_insights aracı 1 Ara 2026 itibarıyla kaldırıldı)`
      Başlık/açıklamada bölümün konusu (yer adı, ana sayı) geçen **ya da** süresi `sure_sn` ± 1,5 sn olup aynı konuyu
      anlatan bir gönderi varsa (`deneme` ögesinde kural farklı: yukarıdaki bölüm): **yükleme yapma**, `npm run yayin -- kaydet <ad> <platform> <url> --tarih <gönderi tarihi>
      --not "platformdan eşitlendi"` ile kaydet ve sonraki ögeye geç. Emin değilsen yükleme, raporda sor.
   1. `npm run yayin -- hazirla <ad>` (render ~3–5 dk). ✗ verirse o ögeyi atla, raporla.
   2. `out/<ad>/yukle.json` → `dosya`, `boyut`.
   3. **Video yükle:** `vidiq_video_upload` `localFile: {path: dosya, sizeBytes: boyut, contentType: "video/mp4"}`,
      `title: <ad>`. Dönen komutu Bash ile çalıştır, sonra `vidiq_video_upload {uploadId}` ile hazır olana dek
      kontrol et → `uploadId` + `videoUrl`. (Aynı `ad` için iki platformda aynı yüklemeyi kullan.)
   4. **YouTube:** `vidiq_social_post_draft_create` → `media: [{type:"video", id: uploadId}]`,
      `destinations: [{platform:"YOUTUBE", platformAccountId, title: youtube.baslik, text: youtube.aciklama,
      tags: youtube.etiketler, privacyStatus: youtube.gizlilik, categoryId: youtube.kategori}]`.
      `ready: true` ise `vidiq_social_post_publish {postId, revision}`. Sonra `vidiq_social_post_status` ile
      video adresi çıkana kadar izle (YouTube doğrulama isterse dur, raporla).
   5. **Instagram (23 Ara 2026'dan beri):** `vidiq_instagram_publish_reel` kaldırıldı. Reels, YouTube ile aynı taslağa
      `{platform:"INSTAGRAM", platformAccountId, text: instagram.aciklama, isAiGenerated: instagram.aiEtiketi}` hedefi
      eklenerek gider (TikTok da aynı taslakta); `vidiq_social_post_status` ile permalink beklenir. `bugunYapilacak` ögesinde `deneme` varsa ayrı taslakla, `trialParams: {graduationStrategy: <deneme>}` ile. Eski yol (artık yok):
      `vidiq_instagram_publish_reel {platformAccountId, videoUrl, caption: instagram.aciklama,
      isAiGenerated: instagram.aiEtiketi}` → `mcpJobId` dönerse `vidiq_job_poll` ile bekle, sonra aynı araçla
      `mcpJobId`; `containerId` dönerse `IN_PROGRESS` bitene dek `containerId` ile tekrar çağır →
      `PUBLISHED` + permalink.
   5b. **YouTube başlığı en fazla 100 karakter.** Uzunsa sadece sondaki hashtag'leri (açıklamada zaten var) sondan
      başa doğru çıkar, metne başka dokunma; raporda söyle. Bölüm yazarken `youtube.baslik` ≤ 100 karakter tutulur.
   6. Hata: **otomatik tekrar deneme, yeni gönderi açma.** Bir gönderinin gidip gitmediği belirsizse (zaman aşımı vb.)
      tekrar göndermeden önce adım 0'daki listeye yeniden bak. Hatayı raporla; öge kuyrukta kalır, ertesi gün denenir.
   7. Başarı: `npm run yayin -- kaydet <ad> <platform> <url>`.
4. `npm run yayin` çıktısını rapora koy. Değişen `yayinlar.csv` + `*.yayin.json` dosyalarını
   `yayın: <ad> <platformlar>` mesajıyla commit'le, `git push origin main` (reddedilirse
   `git fetch origin main && git merge --no-edit FETCH_HEAD` sonra tekrar push).
5. Sabit yorum (`sabitYorum`) vidIQ ile sabitlenemiyor: raporda metni ver, elle yapılmasını bekleme.

## Neden vidIQ

Bulut ortamındaki `youtube.googleapis.com` sırrı yalnızca okuma anahtarı (yükleme için OAuth gerekir,
401 döner). vidIQ'nun YouTube ve Instagram bağlantıları zaten yetkili; dosya `localFile` ile doğrudan
yüklenir, herkese açık bir indirme adresi gerekmez.
