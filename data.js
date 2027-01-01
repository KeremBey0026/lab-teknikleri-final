// Laboratuvar Teknikleri Final Sınavı (Klasik) — Soru Bankası, Kartlar ve 9 PDF Konu Özeti
// 5 Vize Sonrası (Final Ağırlıklı) PDF: Lab T5, Lab T6, Lab T7, Spektrofotometre PDF, KROMATOGRAFİ
// 4 Vize PDF: Lab T1, Lab T2, Lab T3, Lab T4

window.LABT_DATA = {
  PDFS: [
    { id: 't5',   code: 'Lab T5',  short: 'T5 • Su & Saf Su',           title: 'Lab T5 — Suyun Özellikleri ve Saf Su',                      phase: 'final' },
    { id: 't6',   code: 'Lab T6',  short: 'T6 • Gravimetrik & Santrifüj', title: 'Lab T6 — Kimyasal Analiz, Süzme ve Santrifüj',             phase: 'final' },
    { id: 't7',   code: 'Lab T7',  short: 'T7 • Spektrofotometre',       title: 'Lab T7 — Enstrümantal Analiz ve Spektrofotometre',          phase: 'final' },
    { id: 'spek', code: 'Spek PDF',short: 'Spek • Prensip & UV-GB',      title: 'Spektrofotometre PDF — Beer-Lambert, Blank ve Optik Ağlar', phase: 'final' },
    { id: 'krom', code: 'Krom PDF',short: 'Krom • Kromatografi',         title: 'KROMATOGRAFİ — TLC, Rf, Kolon, GC, HPLC ve LC-MS',          phase: 'final' },
    { id: 't1',   code: 'Lab T1',  short: 'T1 • Biyoteknoloji',          title: 'Lab T1 — Biyoteknolojiye Giriş ve Güvenlik Temelleri',      phase: 'vize'  },
    { id: 't2',   code: 'Lab T2',  short: 'T2 • 50 Kural & Aletler',     title: 'Lab T2 — 50 Güvenlik Kuralı, Cam Türleri ve Aletler',       phase: 'vize'  },
    { id: 't3',   code: 'Lab T3',  short: 'T3 • Çözelti, pH & Tampon',   title: 'Lab T3 — Çözelti Hazırlama, Dilüsyon, pH ve Tamponlar',     phase: 'vize'  },
    { id: 't4',   code: 'Lab T4',  short: 'T4 • Sterilizasyon',          title: 'Lab T4 — Sterilizasyon Yöntemleri',                         phase: 'vize'  }
  ],

  CHEATSHEET: [
    { label: 'H–O–H Bağ Açısı & NaCl Çekim Oranı', value: '105° • 1/80', note: 'Lab T5 — Su dipolar yapıdadır; iyonik çekim sudakinin 1/80\'i kadardır.' },
    { label: 'Kolloidal Tanecik & Dializ Por Çapı', value: '1–100 nm • 1–5 nm', note: 'Lab T6 — Santrifüjle ayrılmayan kolloidler yarı geçirgen zarla (dializ) ayrılır.' },
    { label: 'Santrifüj Süpernatant Eğim & Kuvvet', value: '45° eğim • RCF (×g)', note: 'Lab T6 — İşlem sonrası tüp sarsılmadan 45° eğilerek üst faz (süpernatant) aktarılır.' },
    { label: 'Özel Dalga Boyları (DNA / Bradford / Klorofil)', value: '260 / 595 / 700 nm', note: 'Spek PDF — DNA: 260 nm, Bradford (BSA): 595 nm, Klorofil: 700 nm.' },
    { label: 'Beer-Lambert & Vakumlu UV Sınırı', value: 'A = log(I₀ / I₁) • <200 nm', note: 'Spek PDF — 200 nm altında havadaki N₂ ve O₂ absorpsiyon yapar; vakumlu UV gerekir.' },
    { label: 'Işın Kaynakları (UV vs Görünür)', value: 'Döteryum • Tungsten', note: 'Lab T7 & Spek — UV: Döteryum (160–360 nm); Görünür: Tungsten halojen (320–2500 nm).' },
    { label: 'TLC Rf Formülü & Kolon Mobil Fazı', value: 'Rf = Leke / Çözücü • 70:30', note: 'Krom PDF — Kolonda hekzan:aseton (70:30); apolar karoten ilk çıkar.' },
    { label: 'GC Dedektörleri', value: 'FID • TCD • ECD • MS', note: 'Krom PDF — FID (organik miktar), ECD (halojenli), MS (tanımlama, m/z).' },
    { label: 'Pastör Fırını & UHT Sterilizasyon', value: '170°C 1s / 160°C 2s / 150°C 2.5s', note: 'Lab T4 — UHT: 145°C 4 sn → hızla 22°C. Filtre por çapı: 0.22–0.45 µm.' },
    { label: 'Çözelti, Dilüsyon & Kan pH', value: 'C₁V₁ = C₂V₂ • pH 7.35–7.45', note: 'Lab T3 — 1/10 (toplam 10) vs 1:10 (1+10=11). Sabit lab sıcaklığı: 20°C.' }
  ],

  QUESTIONS: [
    // ==================== LAB T5 (FINAL AĞIRLIKLI — 9 SORU) ====================
    {
      id: 't5-1', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Molekül Yapısı',
      q: 'Su molekülünün (H₂O) dipolar (iki kutuplu) yapı kazanmasının nedenini atom düzeni ve bağ açısı üzerinden açıklayınız.',
      keyPoints: [
        'Su molekülü iki hidrojen ve bir oksijen atomunun kovalent bağla birleşmesinden oluşur.',
        'H–O–H bağ açısı yaklaşık 105°\'dir (doğrusal değildir).',
        'Bu açısal dizilim nedeniyle oksijen tarafı negatif (−), iki hidrojenin ağırlık merkezi ise pozitif (+) yüklenir.',
        'Sonuç olarak molekül elektriksel olarak kutuplaşır ve dipolar (iki kutuplu) karakter kazanır.'
      ],
      modelAnswer: 'Su molekülü 2 hidrojen ve 1 oksijen atomunun kovalent bağ ile birleşmesiyle oluşur. Molekülde iki hidrojen atomu arasındaki açı yaklaşık 105°\'dir. Bu geometrik yapı nedeniyle molekülün oksijen tarafı kısmi negatif (−), hidrojenlerin ağırlık merkezi ise kısmi pozitif (+) kutup oluşturur. Bu kutuplaşma suya dipolar (iki kutuplu) özellik kazandırır.',
      tip: '105° bağ açısını, oksijenin (−) ve hidrojen merkezinin (+) kutup oluşturduğunu mutlaka yaz.'
    },
    {
      id: 't5-2', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Çözücülük & Hidrotasyon',
      q: 'Suyun neden "evrensel/mükemmel çözücü" olduğunu açıklayarak hidrotasyon olayını NaCl (yemek tuzu) örneği üzerinden anlatınız.',
      keyPoints: [
        'Suyun yüksek dipol momenti ve yüksek dielektrik sabitesi vardır; bu sayede iyonik bileşikleri kolayca çözer.',
        'Hidrotasyon: Su moleküllerinin negatif (−) kutuplarıyla katyonları, pozitif (+) kutuplarıyla anyonları çevrelemesidir.',
        'NaCl suya atıldığında Na⁺ ve Cl⁻ arasındaki iyonik çekim kuvveti suyun çekim gücünün yaklaşık 1/80\'i kadar zayıf kalır.',
        'İyonlar kristal örgüden ayrılıp su molekülleriyle sarılarak çözeltide hareketli hale geçer.'
      ],
      modelAnswer: 'Su, dipolar yapısı nedeniyle yüksek dipol momentine ve yüksek dielektrik sabitesine sahiptir; bu özellik onu özellikle iyonik bileşikler için mükemmel bir çözücü yapar. İyonik bir katı (örneğin NaCl) suya atıldığında su molekülleri negatif (−) kutuplarıyla Na⁺ katyonlarını, pozitif (+) kutuplarıyla Cl⁻ anyonlarını sarar (hidrotasyon). Na⁺ ve Cl⁻ arasındaki çekim kuvveti suyun iyonları çekme gücünün 1/80\'i kadar kaldığından iyonlar örgüden kopar ve çözeltide serbestçe hareket eder.',
      tip: '"Dielektrik sabitesi", "hidrotasyon" ve "1/80 oranı" kelimeleri tam puan getiren anahtar ifadelerdir.'
    },
    {
      id: 't5-3', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Fiziksel Özellikler',
      q: 'Suyun diğer anorganik maddelerden ayrılan sıvı hal özelliğini, sıcaklık-yoğunluk ilişkisini ve adezyon kavramını açıklayınız.',
      keyPoints: [
        'Su, geniş bir sıcaklık aralığında sıvı haldedir; cıva dışında dünyada sıvı halde bulunan tek anorganik maddedir (petrol ve katran organiktir).',
        'Sıcaklık düştükçe suyun yoğunluğu artar (bu yüzden gemiler deniz suyunda tatlı suya göre, kışın yaza göre daha yüksekte yüzer).',
        'Adezyon: Bir sıvının veya katının başka bir madde yüzeyine yapışma özelliğidir (adsorb su / yüzeyde tutunan su).'
      ],
      modelAnswer: 'Su geniş bir sıcaklık aralığında sıvı kalabilen ve cıva dışında dünyada sıvı halde bulunan tek anorganik maddedir (petrol ve katran organik maddelerdir). Sıcaklık azaldıkça suyun yoğunluğu artar; bu nedenle gemiler yoğunluğu daha yüksek olan deniz suyunda tatlı suya göre ve soğuk kış sularında yaz sularına göre daha yüksekte yüzer. Adezyon ise bir sıvı veya katının başka bir maddenin yüzeyine yapışmasıdır (örneğin suyun cam veya toprak yüzeyinde adsorb su olarak tutunması).',
      tip: 'Cıva istisnasını ve petrol/katranın organik olduğunu eklemek hocanın çok dikkat ettiği bir ayrıntıdır.'
    },
    {
      id: 't5-4', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Saf Su Tanımı',
      q: 'Saf su (distile su / dH₂O) nedir? Şebeke suyu ile elektrik iletkenliği açısından farkını açıklayınız.',
      keyPoints: [
        'Saf su (distile su / dH₂O), yapısında su (H₂O) dışında çözünmüş katı madde, tuz ve mineral bulunmayan damıtık sudur.',
        'Şebeke (çeşme) suyu içerdiği çözünmüş mineraller ve iyonlar nedeniyle elektriği iyi iletir.',
        'Saf suyun içinde serbest iyon ve mineral bulunmadığından elektrik iletkenliği çok zayıftır (neredeyse iletmez).'
      ],
      modelAnswer: 'Saf su (distile su, dH₂O), içerisinde su molekülleri dışında hiçbir çözünmüş katı madde, iyon veya mineral bulunmayan, damıtma yoluyla elde edilmiş sudur. Şebeke suyu yapısındaki çözünmüş tuz ve mineraller sebebiyle elektriği iletirken, saf su iyon içermediği için elektrik iletkenliği son derece zayıftır.',
      tip: 'İletkenlik farkının sebebini "çözünmüş mineral/iyon yokluğu" şeklinde mutlaka bağla.'
    },
    {
      id: 't5-5', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Ultra Distile Su',
      q: 'Ultra distile su nedir, hangi laboratuvar analizlerinde kullanılır ve kullanım zamanlamasında nelere dikkat edilmelidir?',
      keyPoints: [
        'En üst düzeyde saflık, dikkat ve doğruluk gerektiren deneyler için üretilen ultra saf sudur.',
        'Kullanım alanları: Enzim analizleri, makromineral ve iz element analizleri, HPLC, hücre kültürü, moleküler biyoloji ve biyokimya laboratuvarları.',
        'Üretildikten sonra bekletilmeden HEMEN kullanılmalıdır (bekledikçe havadan gaz/kontaminant alıp saflığını kaybedebilir).'
      ],
      modelAnswer: 'Ultra distile su, yüksek hassasiyet ve doğruluk gerektiren analizlerde kullanılan en yüksek saflık derecesindeki sudur. Başlıca enzim analizleri, makromineral ve iz element tayinleri, HPLC, hücre kültürü, moleküler biyoloji analizleri ve biyokimya laboratuvarlarında tercih edilir. Saflığını kaybetmemesi için üretildikten sonra bekletilmeden hemen kullanılmalıdır.',
      tip: '"Hemen kullanılmalıdır" vurgusu + en az 3 örnek (enzim, HPLC, iz element, hücre kültürü) yaz.'
    },
    {
      id: 't5-6', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Cihaz Karşılaştırması',
      q: 'Saf su (distile) cihazının çalışma prensibini açıklayınız ve su filtreleme cihazı ile arasındaki temel farkları yazınız.',
      keyPoints: [
        'Saf su cihazı suyu kaynatıp buharlaştırır, ardından buharı yoğunlaştırıp damıtarak geride mineralleri bırakır ve sadece H₂O üretir.',
        'Filtreleme cihazı ise suyu filtrelerden geçirerek insan tüketimine uygun, mineralli içme suyu üretir; tüm mineralleri uzaklaştırmaz.',
        'Saf su içmek insan sağlığına fayda sağlamaz (mineral eksikliği); buna karşılık filtrelenmiş içme suyu da mineralleri yüzünden laboratuvar deneylerinde kullanılamaz.',
        'Yüksek saf su tüketimi olan laboratuvarlarda saf su cihazı hem daha ekonomik hem de daha hızlıdır.'
      ],
      modelAnswer: 'Saf su (distile) cihazı, suyu ısıtıp kaynatarak buharlaştırır ve bu buharı soğutucu bölmede tekrar yoğunlaştırıp damıtır; böylece çözünmüş katı ve minerallerden arınmış yalnızca H₂O üretir. Su filtreleme cihazı ise kirleticileri süzerek mineralli içme suyu sağlar. İki su birbirinin yerine kullanılamaz: saf su içmek mineral içermediği için faydalı değildir, filtrelenmiş içme suyu da içerdiği mineraller reaksiyonları bozacağından deneylerde kullanılmaz. Ayrıca tüketimin fazla olduğu laboratuvarlarda distile su cihazı kullanmak daha hızlı ve ekonomiktir.',
      tip: 'Kaynatma → Buharlaştırma → Yoğunlaştırma/Damıtma sırasını ve "birbirinin yerine kullanılmaz" cümlesini ekle.'
    },
    {
      id: 't5-7', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Kalite Kontrol',
      q: 'Laboratuvarda kullanılan saf suyun kalitesi neden sık sık kontrol edilmelidir? Kalite bozulursa deneyler nasıl etkilenir?',
      keyPoints: [
        'Cihaz arızası, kireçlenme, depolama veya ortamdan kontaminasyon nedeniyle saf suya iyon, mineral veya mikroorganizma karışabilir.',
        'İletkenlik ölçümü gibi kontrollerle suyun saf kaldığından emin olunur.',
        'Saflığı bozulmuş su, özellikle hassas kimyasal, enzimatik ve spektrofotometrik/kromatografik analizlerde yanlış ve tekrarlanamaz sonuçlara yol açar.'
      ],
      modelAnswer: 'Laboratuvarda kullanılan saf suyun saflık derecesi cihaz performansı, depolama koşulları veya dış kontaminasyon nedeniyle zamanla düşebilir. Suya karışan az miktardaki mineral, iyon veya organik kirletici bile özellikle enzim, iz element, HPLC ve spektrofotometre analizlerinde reaksiyonları bozarak hatalı sonuçlara yol açar. Bu nedenle saf suyun kalitesi (iletkenlik vb.) düzenli aralıklarla kontrol edilmelidir.',
      tip: 'Hem kontaminasyon nedenini hem de deney doğruluğuna etkisini belirt.'
    },
    {
      id: 't5-8', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Hal Değişimi',
      q: 'Suyun katı, sıvı ve gaz halleri arasında kimyasal formül ve atom dizilimi açısından nasıl bir fark vardır?',
      keyPoints: [
        'Üç fiziksel halde de (katı/buz, sıvı/su, gaz/buhar) kimyasal formül değişmez, daima H₂O\'dur.',
        'Farklı olan şey moleküllerin / atomların uzaydaki sıralanışı ve aralarındaki mesafedir.',
        'Hal değişimi kimyasal değil fiziksel bir olaydır.'
      ],
      modelAnswer: 'Suyun katı (buz), sıvı ve gaz (buhar) hallerinin tamamında kimyasal bileşimi ve formülü aynıdır (H₂O). Farklılık, moleküllerin uzaydaki diziliminden, düzeninden ve birbirine olan uzaklığından kaynaklanır.',
      tip: 'Kısa ama net bir soru: "Formül aynı (H₂O), atom/molekül sıralanışı farklı."'
    },
    {
      id: 't5-9', pdf: 't5', phase: 'final', points: 10, tag: 'Lab T5 • Özet Karşılaştırma',
      q: 'Şebeke suyu, distile su (dH₂O) ve ultra distile su kavramlarını saflık derecesi ve kullanım alanı bakımından karşılaştırınız.',
      keyPoints: [
        'Şebeke suyu: Çözünmüş mineral ve iyon içerir, elektriği iletir; genel temizlik dışında hassas deneylerde kullanılmaz.',
        'Distile su (dH₂O): Damıtma ile katı/minerallerden arındırılmıştır, elektrik iletkenliği zayıftır; rutin laboratuvar çözeltileri ve durulamalarda kullanılır.',
        'Ultra distile su: En üst düzey saflıktadır; enzim, iz element, HPLC, hücre kültürü ve moleküler analizlerde üretildiği anda hemen kullanılır.'
      ],
      modelAnswer: 'Şebeke suyu çözünmüş mineral ve tuzlar içerdiği için elektriği iletir ve deneysel hazırlıklarda kullanılmaz. Distile su (dH₂O) damıtılarak minerallerden arındırılmış olup elektrik iletkenliği zayıftır; rutin çözelti hazırlamada ve cam malzeme durulamada kullanılır. Ultra distile su ise en yüksek saflık derecesine sahiptir; enzim, makromineral, iz element, HPLC, hücre kültürü ve moleküler biyoloji gibi kritik analizlerde üretilir üretilmez hemen kullanılmalıdır.',
      tip: 'Üçünü tablo gibi kademeli artan saflık sırasıyla yazmak çok düzenli görünür.'
    },

    // ==================== LAB T6 (FINAL AĞIRLIKLI — 11 SORU) ====================
    {
      id: 't6-1', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Analiz Sınıflandırması',
      q: 'Kimyasal analizler amaçlarına ve uygulama prensiplerine göre nasıl sınıflandırılır? Maddeler halinde yazınız.',
      keyPoints: [
        'Amacına göre 2 gruba ayrılır: Kalitatif (nitel — ne var?) ve Kantitatif (nicel — ne kadar var?).',
        'Uygulama prensibine göre 3 ana gruba ayrılır: 1) Gravimetrik analiz, 2) Volumetrik analiz, 3) Enstrümantal (aletli) analiz.'
      ],
      modelAnswer: 'Kimyasal analizler amacına göre Kalitatif (nitel; örneğin içinde hangi maddelerin bulunduğunu belirleyen) ve Kantitatif (nicel; maddelerin miktarını belirleyen) olarak ikiye ayrılır. Uygulama prensibine göre ise 3 gruba ayrılır: 1. Gravimetrik yöntemler (tartıma dayalı), 2. Volumetrik yöntemler (hacim ölçümüne dayalı), 3. Enstrümantal yöntemler (cihaz/alet ölçümüne dayalı).',
      tip: 'Hem amaç (kalitatif/kantitatif) hem prensip (gravimetrik, volumetrik, enstrümantal) ayrımını yaz.'
    },
    {
      id: 't6-2', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Gravimetrik Yöntem',
      q: 'Gravimetrik analiz yöntemi nedir? Gravimetrik analizlerde uygulanan temel laboratuvar işlemlerinden en az 7 tanesini yazınız.',
      keyPoints: [
        'Gravimetrik yöntem, kimyasal reaksiyon sonucunda elde edilen maddenin tartım (kütle ölçümü) ile miktarının bulunmasına dayanır.',
        '9 temel işlem: 1) Örnek alma, 2) Çöktürme, 3) Süzme (filtrasyon), 4) Yıkama, 5) Kurutma ve yakma, 6) Buharlaştırma, 7) Distilasyon, 8) Kristallendirme, 9) Süblimleşme.'
      ],
      modelAnswer: 'Gravimetrik yöntem, bir analizde reaksiyon sonucu oluşan veya ayrılan bileşenin hassas tartım yoluyla miktarının belirlenmesidir. Bu yöntemde uygulanan temel işlemler: 1. Örnek alma, 2. Çöktürme, 3. Süzme (filtrasyon), 4. Yıkama, 5. Kurutma ve yakma, 6. Buharlaştırma, 7. Distilasyon, 8. Kristallendirme ve 9. Süblimleşmedir.',
      tip: 'Gravimetri = "tartım" kelimesini mutlaka geçir ve 9 işlemi akış sırasıyla hatırla.'
    },
    {
      id: 't6-3', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Çöktürme & Dekantasyon',
      q: 'Çökme, çökelek, çöktürme ve dekantasyon (aktarma) kavramlarını tanımlayınız.',
      keyPoints: [
        'Çökme: İki çözelti karıştırıldığında çözünmeyen bir katının oluşup sıvı fazdan ayrılması olayıdır.',
        'Çökelek: Çökme sonucunda oluşan çözünmeyen katı maddedir.',
        'Çöktürme: Bir maddenin çözeltiden çökelek halinde ayrılmasını sağlama işlemidir.',
        'Dekantasyon (aktarma): Çökelek dibe çöktükten sonra üstte kalan duru sıvının, çökeleği bulandırmadan dikkatlice başka bir kaba aktarılmasıdır.'
      ],
      modelAnswer: 'İki çözelti karıştırıldığında çözünmeyen katı bir maddenin oluşarak sıvıdan ayrılması olayına çökme, oluşan katı maddeye çökelek, bu ayırma işlemine ise çöktürme denir. Çökelek kabın dibine tamamen çöktükten sonra üstte kalan berrak sıvının çökeleği kaldırmadan ve bulandırmadan yavaşça başka bir kaba dökülmesi işlemine dekantasyon (aktarma) adı verilir.',
      tip: 'Dekantasyonda "üstteki duru sıvıyı bulandırmadan aktarma" ifadesi anahtar cümledir.'
    },
    {
      id: 't6-4', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Ayırma Teknikleri',
      q: 'a) Süzme ile ayrılamayan ince/hafif katılar, b) Santrifüjle ayrılamayan kolloidal tanecikler, c) Birbiri içinde çözünmeyen sıvı-sıvı karışımlar hangi yöntem ve araçlarla ayrılır? Açıklayınız.',
      keyPoints: [
        'a) İnce ve hafif katı tanecikler → Santrifüjleme (merkezkaç kuvveti ve yoğunluk farkı ile ayırma).',
        'b) Kolloidal tanecikler (1–100 nm) → Dializ (1–5 nm por çaplı yarı geçirgen zar: selofan, hayvan derisi veya parşömen kağıdı).',
        'c) Heterojen sıvı-sıvı karışımlar → Ayırma hunisi (yoğunluğu fazla olan alt faz musluk açılarak ayrılır).'
      ],
      modelAnswer: 'a) Süzgeç kağıdından geçebilecek kadar ince veya hafif katılar merkezkaç kuvveti kullanarak yoğunluk farkından yararlanan santrifüj yöntemiyle ayrılır. b) Santrifüjle bile ayrılamayan 1–100 nm boyutundaki kolloidal tanecikler, 1–5 nm por çapına sahip yarı geçirgen zarlar (selofan, hayvan derisi, parşömen) kullanılarak dializ yöntemiyle ayrılır. c) Birbiriyle karışmayan heterojen sıvı-sıvı karışımlar ise ayırma hunisine alınarak yoğunluk farkıyla fazların ayrılması beklenir ve alt musluktan ayrılır.',
      tip: 'Kolloid boyutunu (1–100 nm) ve dializ zarı por çapını (1–5 nm) yazmak büyük artı puan kazandırır.'
    },
    {
      id: 't6-5', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Süzme (Filtrasyon)',
      q: 'Süzme (filtrasyon) işleminde kullanılan temel laboratuvar malzemelerini ve vakumla hızlı süzmenin nasıl yapıldığını açıklayınız.',
      keyPoints: [
        'Normal süzmede 60° koni biçiminde katlanmış veya çok katlı kantitatif süzgeç kağıtları kullanılır.',
        'Özel süzgeçler: Gooch süzgeçleri ve gözenekli (poroz) asbestsiz porselen süzgeçler.',
        'Vakum altında hızlı süzme için delikli porselen Buchner hunisi, yan kollu Nuçe erleni üzerine yerleştirilir ve vakum uygulanır.'
      ],
      modelAnswer: 'Süzme işleminde katı fazı sıvıdan ayırmak için 60° koni şeklinde veya çok katlı olarak katlanmış kantitatif süzgeç kağıtları kullanılır. Ayrıca Gooch süzgeçleri ve gözenekli (poroz) asbestsiz porselen süzgeçler de tercih edilir. Süzme işlemini hızlandırmak gerektiğinde vakum altında süzme yapılır; bunun için delikli porselen Buchner hunisi lastik conta ile Nuçe erlenine oturtulur ve erlenin yan kolundan vakum uygulanarak sıvının hızla çekilmesi sağlanır.',
      tip: 'Buchner hunisi + Nuçe erleni ikilisini ve Gooch süzgecini mutlaka yaz.'
    },
    {
      id: 't6-6', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Santrifüj Prensibi & Yapısı',
      q: 'Santrifüj cihazının çalışma prensibini, kullanım amacını ve temel yapısal parçalarını yazınız.',
      keyPoints: [
        'Prensip: Elektrik motoruyla yüksek hızda döndürme sonucu oluşan merkezkaç kuvveti sayesinde farklı yoğunluktaki maddelerin ayrıştırılması.',
        'Kullanım amacı: Kan (serum/plazma), idrar, BOS ve diğer vücut sıvılarının ayrıştırılması, hücre yoğunlaştırma ve çöktürme.',
        'Ana parçalar: Rotor (tüplerin yerleştirildiği kafes/başlık), çevirme mili (şaft) ve elektrik motoru.',
        'Kontrol donanımları: Açma-kapama düğmesi, zamanlayıcı (timer), hız kontrolü, takometre (devir göstergesi), fren ve opsiyonel soğutucu.'
      ],
      modelAnswer: 'Santrifüj cihazı, tüplerin yerleştirildiği rotoru yüksek hızda döndürerek merkezkaç kuvveti oluşturur ve karışım içindeki bileşenlerin yoğunluk farkına göre ayrılmasını sağlar. Başlıca serum/plazma eldesi, idrar, BOS ve diğer vücut sıvılarının ayrıştırılması ile hücre yoğunlaştırmada kullanılır. Temel parçaları rotor (kafes), çevirme mili (şaft) ve elektrik motorudur; kontrol panelinde ise açma düğmesi, zamanlayıcı, hız ayarı, takometre, fren ve soğutmalı modellerde soğutucu ünite bulunur.',
      tip: 'Rotor + mil + motor üçlüsü ve kontrol paneli öğelerini (takometre, zamanlayıcı, fren) say.'
    },
    {
      id: 't6-7', pdf: 't6', phase: 'final', points: 15, tag: 'Lab T6 • Santrifüj Çeşitleri',
      q: 'Laboratuvarda kullanılan 5 temel santrifüj çeşidini yazarak her birinin özelliğini ve kullanım alanını kısaca açıklayınız.',
      keyPoints: [
        '1. Masaüstü santrifüj: Az yer kaplar; doku kültürü, protein, DNA/RNA çalışmalarında kullanılır.',
        '2. Klinik santrifüj: Hastane ve polikliniklerde kan hücreleri, plazma ve serum ayrımında kullanılır.',
        '3. Vakum santrifüjü: Numune ayrıştırma ve konsantre etme (ısı/gaz uzaklaştırma); genomik, mikrobiyoloji ve ilaç geliştirme.',
        '4. Soğutmalı santrifüj: Yüksek hızda dönmenin oluşturduğu ısıyı engelleyerek sıcaklığa duyarlı biyomolekülleri/hücreleri korur.',
        '5. Mikro santrifüj: Tezgah üstü, en çok tercih edilen küçük hacimli santrifüj; kan ve DNA/RNA mikro tüp çalışmalarında kullanılır.'
      ],
      modelAnswer: '1. Masaüstü santrifüj: Kompakt yapıdadır; doku kültürü, protein, DNA ve RNA ayrımında kullanılır.\n2. Klinik santrifüj: Hastane ve klinik laboratuvarlarda tam kandan serum, plazma ve kan hücrelerinin ayrıştırılmasında kullanılır.\n3. Vakum santrifüjü: Vakum altında numuneyi ayrıştırır ve konsantre eder, ısı ve gazları uzaklaştırır; genomik, mikrobiyoloji ve ilaç geliştirmede kullanılır.\n4. Soğutmalı santrifüj: Dönme sırasında oluşan sürtünme ısısını kontrol altında tutarak ısıya duyarlı numunelerin (enzim, protein vb.) bozulmasını önler.\n5. Mikro santrifüj: Tezgah üstü kullanılan ve en çok tercih edilen türdür; küçük hacimli kan ve DNA/mikrotüp işlemlerinde kullanılır.',
      tip: 'Baş harf kodlaması: Ma-K-Va-S-Mi (Masaüstü, Klinik, Vakum, Soğutmalı, Mikro).'
    },
    {
      id: 't6-8', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • RCF Kavramı',
      q: 'Santrifüjlemede RCF (Rölatif Santrifüj Kuvveti) nedir, nasıl ifade edilir ve neden önemlidir?',
      keyPoints: [
        'RCF (Relative Centrifugal Force / Rölatif Santrifüj Kuvveti), bir karışımdaki iki fazı birbirinden ayırmak için uygulanan merkezkaç kuvvetidir.',
        'Yerçekimi ivmesinin katı (×g) olarak ifade edilir (örneğin 3000×g, 5000×g, 10000×g).',
        'Rotor yarıçapından bağımsız olarak standart ve tekrarlanabilir ayırma koşulu belirlediği için protokollerde önemlidir.'
      ],
      modelAnswer: 'RCF (Rölatif Santrifüj Kuvveti), santrifüj sırasında iki fazı yoğunluk farkına göre ayırmak için numuneye etki eden bağıl merkezkaç kuvvetidir. Yerçekiminin katları şeklinde (×g; örneğin 3000×g, 5000×g, 10000×g) ifade edilir. Farklı cihazlarda aynı ayırma verimini elde etmek için gereken gücü standartlaştırır.',
      tip: 'RCF = yerçekiminin katı (×g) olduğunu ve iki fazı ayırmak için gereken güç olduğunu belirt.'
    },
    {
      id: 't6-9', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Dengeleme & Güvenlik',
      q: 'Santrifüj cihazına tüpler nasıl yerleştirilmelidir? Tek bir numune tüpü varsa ne yapılır ve dengesiz yükleme nelere yol açar?',
      keyPoints: [
        'Tüpler rotora karşılıklı, simetrik ve eşit ağırlıkta yerleştirilmelidir.',
        'Tek bir tüp santrifüj edilecekse tam karşısına aynı tip, aynı hacimde/ağırlıkta su dolu bir denge tüpü konur.',
        'Dengesiz yerleştirme şiddetli titreşime neden olur; bu da tüplerin kırılmasına, numunenin dökülmesine ve cihazın/milin bozulmasına yol açar.'
      ],
      modelAnswer: 'Santrifüj tüpleri rotora daima karşılıklı, simetrik ve birbirine eşit ağırlıkta olacak şekilde yerleştirilmelidir. Eğer yalnızca tek bir örnek tüpü varsa tam karşısındaki yuvaya aynı seviyede ve eşit ağırlıkta su doldurulmuş bir denge tüpü konulur. Denge sağlanmazsa yüksek devirde şiddetli titreşim oluşur; tüpler kırılabilir, numune saçılabilir ve cihazın rotor/mil mekanizması zarar görür.',
      tip: 'Simetrik + eşit ağırlık + tek tüpte su dolu denge tüpü + titreşim/kırılma/cihaz arızası.'
    },
    {
      id: 't6-10', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Kullanım Kuralları & Süpernatant',
      q: 'Santrifüj çalışırken uyulması gereken güvenlik kuralları nelerdir? İşlem tamamlandıktan sonra üst faz (süpernatant) nasıl aktarılır?',
      keyPoints: [
        'Cihaz çalışırken kapağı kesinlikle açılmaz.',
        'Süre bitince rotor tamamen durmadan kapak açılmaz ve dönen rotor asla elle durdurulmaya çalışılmaz.',
        'İşlem bitiminde tüp dikkatlice çıkarılır, çökeleği sarsmadan 45° eğimle tutulur.',
        'Üstte kalan sıvı faz (süpernatant) çökeleği bulandırmadan yavaşça başka bir tüpe aktarılır (veya pipetlenir).'
      ],
      modelAnswer: 'Santrifüj çalışırken kapak kesinlikle açılmamalıdır; işlem bittiğinde cihaz kendi kendine tamamen durana kadar beklenmeli ve rotor asla elle durdurulmaya çalışılmamalıdır. İşlem sonrasında tüp sarsılmadan alınır, yaklaşık 45° eğimle tutularak alttaki çökelti (pellet) hareket ettirilmeden üstte kalan berrak sıvı faz (süpernatant) yavaşça başka bir tüpe aktarılır.',
      tip: '"Kapak açılmaz + elle durdurulmaz + 45° eğim + süpernatant" dörtlüsünü eksiksiz yaz.'
    },
    {
      id: 't6-11', pdf: 't6', phase: 'final', points: 10, tag: 'Lab T6 • Dializ Detayı',
      q: 'Dializ yöntemi hangi tür karışımları ayırmak için kullanılır ve çalışma mekanizmasında kullanılan zarların özellikleri nelerdir?',
      keyPoints: [
        'Santrifüjleme ile dahi ayrılamayan 1–100 nm boyutundaki kolloidal tanecikleri çözünmüş küçük molekül/iyonlardan ayırmak için kullanılır.',
        'Por çapı 1–5 nm olan yarı geçirgen zarlar kullanılır.',
        'Zar örnekleri: Selofan, hayvan derisi veya parşömen kağıdı.',
        'Küçük moleküller/iyonlar zar porlarından geçebilirken büyük kolloidal tanecikler zar içinde kalır.'
      ],
      modelAnswer: 'Dializ, santrifüjle ayrılamayan 1–100 nm boyutundaki kolloidal tanecikleri daha küçük çözünmüş molekül ve iyonlardan ayırmak için kullanılır. Bu işlemde selofan, hayvan derisi veya parşömen gibi por çapı 1–5 nm olan yarı geçirgen zarlar kullanılır. Küçük çözünen maddeler zardan dış ortama geçerken büyük kolloidal tanecikler zarın içinde tutulur.',
      tip: '1–100 nm (kolloid) vs 1–5 nm (zar poru) ve 3 zar örneği (selofan, parşömen, hayvan derisi).'
    },

    // ==================== LAB T7 (FINAL AĞIRLIKLI — 10 SORU) ====================
    {
      id: 't7-1', pdf: 't7', phase: 'final', points: 10, tag: 'Lab T7 • Enstrümantal Yöntemler',
      q: 'Enstrümantal (aletli) analiz yöntemlerinin 3 ana grubunu yazınız ve spektrofotometrenin temel ölçüm prensibini tanımlayınız.',
      keyPoints: [
        '3 ana enstrümantal analiz grubu: 1) Spektroskopik analiz, 2) Elektrokimyasal analiz, 3) Kromatografik analiz.',
        'Spektrofotometre (kolorimetre), bir çözeltiden geçen veya çözelti tarafından absorbe edilen (soğurulan) ışın miktarını ölçerek madde analizi yapan cihazdır.'
      ],
      modelAnswer: 'Enstrümantal (aletli) analiz yöntemleri 3 ana gruba ayrılır: Spektroskopik analizler, Elektrokimyasal analizler ve Kromatografik analizler. Spektrofotometre (kolorimetre), örneğin bulunduğu küvetten geçen veya örnek tarafından absorbe edilen ışın miktarını belirli bir dalga boyunda ölçerek kalitatif ve kantitatif analiz yapılmasını sağlayan cihazdır.',
      tip: '3 grubu (Spektroskopik, Elektrokimyasal, Kromatografik) net sırala.'
    },
    {
      id: 't7-2', pdf: 't7', phase: 'final', points: 15, tag: 'Lab T7 • 5 Ana Bölüm',
      q: 'Bir spektrofotometrenin 5 ana bölümünü sırasıyla yazınız ve her birinin görevini kısaca açıklayınız.',
      keyPoints: [
        '1. Işın kaynağı: Ölçüm için gerekli ışığı üretir (Görünür alan: Tungsten lamba; UV bölge: Döteryum veya hidrojen lambası).',
        '2. Monokromatör: Beyaz ışıktan yalnızca istenilen dalga boyundaki ışını seçer (basit kolorimetrelerde bunun yerine filtre bulunur).',
        '3. Küvet: Analiz edilecek örneğin konulduğu, ışığı geçiren cam, kuvartz veya plastik kaptır.',
        '4. Fototüpler (Foton detektörleri): Örnekten geçerek gelen ışın miktarını algılar ve elektrik sinyaline çevirir.',
        '5. Fotometre / Yazıcı (Gösterge): Detektörden gelen sinyali okunabilir forma (dijital ekran, skala, bilgisayar/grafik) dönüştürür.'
      ],
      modelAnswer: '1. Işın kaynağı: Örneğe gönderilecek ışığı sağlar (Görünür bölgede Tungsten, UV bölgede Döteryum lambası).\n2. Monokromatör: Polikromatik (beyaz) ışıktan analiz için istenen tek bir dalga boyunu ayırır (kolorimetrelerde filtre kullanılır).\n3. Küvet: Çözeltinin yerleştirildiği, seçilen dalga boyuna geçirgen cam, kuvartz veya plastik kap.\n4. Fototüpler (Foton detektörleri): Küvetten geçip ulaşan ışık şiddetini tespit eder.\n5. Fotometre / Yazıcı: Algılanan sinyali absorbans/geçirgenlik veya konsantrasyon değerine çevirerek dijital gösterge, skala veya bilgisayara aktarır.',
      tip: 'Işığın izlediği yolu takip et: Kaynak → Monokromatör → Küvet → Detektör (Fototüp) → Gösterge/Yazıcı.'
    },
    {
      id: 't7-3', pdf: 't7', phase: 'final', points: 10, tag: 'Lab T7 • Işın Kaynakları & Küvet',
      q: 'Spektrofotometrede görünür bölge ve UV bölge için hangi ışın kaynakları kullanılır? Kolorimetre ile spektrofotometre arasındaki dalga boyu seçici farkı nedir?',
      keyPoints: [
        'Görünür alan (GA/VIS) için Tungsten lamba kullanılır.',
        'UV (morötesi) bölge için Döteryum (Deuterium) lambası (bazı cihazlarda Hidrojen lambası) kullanılır.',
        'Spektrofotometrede istenen dalga boyu monokromatör (prizma/optik ağ) ile hassas seçilirken, kolorimetrede basit ışık filtreleri kullanılır.'
      ],
      modelAnswer: 'Spektrofotometrede görünür bölgede (VIS) Tungsten lamba, UV bölgede ise Döteryum (bazen Hidrojen) lambası kullanılır. Dalga boyu seçimi açısından spektrofotometrelerde dar ve hassas dalga boyu seçebilen monokromatör bulunurken, kolorimetrelerde daha basit renk filtreleri kullanılır.',
      tip: 'VIS = Tungsten, UV = Döteryum; Spektrofotometre = Monokromatör, Kolorimetre = Filtre.'
    },
    {
      id: 't7-4', pdf: 't7', phase: 'final', points: 10, tag: 'Lab T7 • Cihaz Çeşitleri',
      q: 'Spektrofotometreler dizaynlarına göre kaç çeşide ayrılır? Modern spektrofotometrelerin çalışma aralığı ve sağladığı başlıca avantajlar nelerdir?',
      keyPoints: [
        'Dizayna göre 3 çeşittir: 1) Tek Işınlı, 2) Çift Işınlı, 3) Çift Işınlı ve Çift Kanallı.',
        'Modern cihazlar 200–2500 nm aralığında UV, görünür (VIS) ve IR (kızılötesi) ölçüm yapabilir.',
        'Kalibrasyon eğrisini otomatik çizip doğrudan konsantrasyon (derişim) değeri verebilir.'
      ],
      modelAnswer: 'Spektrofotometreler optik dizaynlarına göre 3 gruba ayrılır: 1. Tek ışınlı, 2. Çift ışınlı, 3. Çift ışınlı ve çift kanallı. Modern bilgisayarlı spektrofotometreler 200–2500 nm gibi geniş bir aralıkta (UV/VIS/IR) ölçüm yapabilir, standartlarla kalibrasyon eğrisini otomatik oluşturup bilinmeyen örneğin konsantrasyonunu doğrudan hesaplayabilir.',
      tip: '3 dizayn tipi + 200–2500 nm aralığı + otomatik kalibrasyon eğrisi.'
    },
    {
      id: 't7-5', pdf: 't7', phase: 'final', points: 10, tag: 'Lab T7 • Stabilite Faktörleri',
      q: 'Spektrofotometre cihazının stabilitesini (kararlı çalışmasını) etkileyen 4 temel çevresel/laboratuvar faktörünü yazınız.',
      keyPoints: [
        '1. Ani sıcaklık değişmeleri.',
        '2. Laboratuvar kontaminantları (asit buharları, organik çözücü buharları vb.).',
        '3. Elektrik ve voltaj dalgalanmaları / değişimleri.',
        '4. Ortamın ve cihazın temizlik şartları (toz, döküntü vb.).'
      ],
      modelAnswer: 'Spektrofotometrenin stabil çalışmasını etkileyen 4 temel faktör şunlardır: 1. Ani sıcaklık değişmeleri, 2. Asit buharı ve organik çözücüler gibi laboratuvar kontaminantları, 3. Elektrik ve şebeke voltajındaki dalgalanmalar, 4. Laboratuvarın ve cihazın temizlik şartları.',
      tip: 'Sıcaklık + Kontaminant (asit/organik buhar) + Elektrik/Voltaj + Temizlik.'
    },
    {
      id: 't7-6', pdf: 't7', phase: 'final', points: 10, tag: 'Lab T7 • Hata Kaynakları',
      q: 'Spektrofotometrik ölçümlerde karşılaşılan hata kaynakları kaç ana grupta toplanır? Örnekleriyle açıklayınız.',
      keyPoints: [
        '1. Standart madde hazırlama hataları: Yanlış tartım ve hatalı dilüsyon (seyreltme).',
        '2. Çalışma şartları ve küvet hataları: Kontaminasyon, çözeltiyi fazla bekletme, oksidasyon; küvetin kalınlığı, genişliği, malzemesi veya iç/dış yüzeyinde bulaşık/parmak izi olması.',
        '3. Cihaz aksamı hataları: Işın kaynağı eskimesi, fototüp (detektör) arızası, yazıcı/okuyucu hatası ve kalibrasyon bozukluğu.'
      ],
      modelAnswer: 'Spektrofotometrik hata kaynakları 3 ana grupta toplanır:\n1. Standart hazırlama hataları: Standart maddenin hatalı tartılması veya yanlış seyreltilmesi.\n2. Çalışma şartları ve küvet hataları: Örnekte kontaminasyon, bekletmeye bağlı bozunma/oksidasyon; küvetin optik kalınlığının, genişliğinin veya malzemesinin uygun olmaması ve küvetin iç/dış yüzeyinde leke veya bulaşık bulunması.\n3. Cihaz aksamı hataları: Işın kaynağı, fototüp, yazıcı arızaları ve kalibrasyon hataları.',
      tip: '3 kaynak: İnsan/Hazırlama + Küvet/Ortam + Cihaz aksamı.'
    },
    {
      id: 't7-7', pdf: 't7', phase: 'final', points: 15, tag: 'Lab T7 • Biyomolekül Yöntemleri',
      q: 'Spektrofotometre ile karbonhidrat, aminoasit ve protein tayininde kullanılan başlıca yöntemleri yazınız. Diğer kullanım alanlarından 4 örnek veriniz.',
      keyPoints: [
        'Karbonhidrat tayini: Fenol-sülfürik asit metodu.',
        'Aminoasit tayini: Ninhidrin metodu.',
        'Protein tayini: UV absorbans, Biüret, Lowry, Bradford ve S–H / S–S grubu ölçümü (ayrıca α-heliks ve H bağları için difference spektroskopisi).',
        'Diğer kullanım alanları (en az 4): Nükleik asitler (DNA/RNA), lipitler (kolesterol), vitaminler, mineraller (P, Ca, Fe), ATP/ADP ve toksin tayini.'
      ],
      modelAnswer: 'Spektrofotometrede Lambert-Beer kanununun geçerli olduğu ortamlarda başlıca biyomolekül tayin yöntemleri:\n• Karbonhidratlar: Fenol-sülfürik asit metodu\n• Aminoasitler: Ninhidrin metodu\n• Proteinler: UV absorbans, Biüret, Lowry, Bradford ve S–H/S–S ölçümü (yapısal α-heliks ve H bağları için difference spektroskopisi).\nDiğer kullanım alanları arasında nükleik asitler (DNA/RNA), lipitler (kolesterol), vitaminler, mineraller (P, Ca, Fe), ATP/ADP ve toksinlerin kantitatif tayini yer alır.',
      tip: 'Eşleştirmeleri ezberle: Karbonhidrat=Fenol-sülfürik, Aminoasit=Ninhidrin, Protein=Biüret/Lowry/Bradford/UV.'
    },
    {
      id: 't7-8', pdf: 't7', phase: 'final', points: 10, tag: 'Lab T7 • Mikrobiyolojik Analizler',
      q: 'Spektrofotometre mikrobiyolojik analizlerde (mikroorganizma sayımında) nasıl kullanılır? Avantajları ve en önemli dezavantajı nelerdir?',
      keyPoints: [
        'Hücre süspansiyonlarının oluşturduğu türbidite (bulanıklık) belirli dalga boylarında ışığı absorbe/saçar; bu absorbans ölçülerek hücre yoğunluğu belirlenir.',
        'Doğru sayım için her mikroorganizma türüne özgü ayrı bir standart kurve (kalibrasyon eğrisi) hazırlanmalıdır.',
        'Avantajları: Kolay ve hızlıdır, analizi yapılan örneği tahrip etmez (bozmaz).',
        'Dezavantajı: Hassasiyeti nispeten düşüktür.'
      ],
      modelAnswer: 'Mikrobiyolojik analizlerde sıvı kültürlerdeki hücre süspansiyonlarının yarattığı türbidite (bulanıklık), belirli bir dalga boyunda absorbans değeri verir. Her mikroorganizma için önceden hazırlanmış ayrı bir standart kurve (eğri) kullanılarak bu absorbans değerinden hızlı hücre sayımı yapılır. Yöntemin avantajları kolay ve hızlı olması ile örneği tahrip etmemesidir; temel dezavantajı ise hassasiyetinin nispeten düşük olmasıdır.',
      tip: '"Türbidite (bulanıklık)", "her mikroorganizma için ayrı standart kurve", "tahrip etmez" ve "hassasiyeti düşük" kilit kelimelerdir.'
    },
    {
      id: 't7-9', pdf: 't7', phase: 'final', points: 10, tag: 'Lab T7 • Küvet Hataları',
      q: 'Spektrofotometrede kullanılan küvetler hangi malzemelerden yapılır ve küvete bağlı ölçüm hataları nasıl önlenir?',
      keyPoints: [
        'Küvetler cam, kuvartz (özellikle UV bölgede) veya plastikten yapılır.',
        'Küvetin ışık yolu kalınlığı, genişliği ve malzemesi standart ve birbirine eş olmalıdır.',
        'Küvetlerin iç ve dış yüzeyinde leke, damla, çizik veya parmak izi olmamalı; optik yüzeylere çıplak elle dokunulmamalı ve temiz tutulmalıdır.'
      ],
      modelAnswer: 'Spektrofotometre küvetleri analiz edilen dalga boyuna göre cam, kuvartz veya plastik malzemeden üretilir. Ölçüm hatasını önlemek için aynı seri ölçümlerde kalınlığı, genişliği ve malzemesi özdeş küvetler kullanılmalı; küvetlerin iç ve dış yüzeylerinde herhangi bir bulaşık, çözelti kalıntısı veya parmak izi bulunmamasına dikkat edilmelidir.',
      tip: 'UV bölgede cam ışığı soğurduğu için kuvartz küvet tercih edilir.'
    },
    {
      id: 't7-10', pdf: 't7', phase: 'final', points: 10, tag: 'Lab T7 • Spektrofotometre & Detektör Rolü',
      q: 'Spektrofotometre hangi temel kanunun geçerli olduğu ortamlarda kantitatif analiz yapar ve kromatografi gibi diğer sistemlerde nasıl bir rol üstlenir?',
      keyPoints: [
        'Lambert-Beer kanununun geçerli olduğu (absorbansın derişimle doğrusal arttığı) ortamlarda kantitatif (nicel) analiz yapar.',
        'Diğer analitik cihazlarda (örneğin HPLC gibi kromatografi sistemlerinde) kolondan çıkan maddeleri tespit eden detektör olarak da kullanılır.'
      ],
      modelAnswer: 'Spektrofotometre, Lambert-Beer kanununun geçerli olduğu derişim aralıklarında çözeltideki maddenin miktarını (kantitatif analiz) belirler. Bunun yanında kromatografi (örneğin HPLC) gibi ayırma sistemlerinin çıkışında bileşenleri algılayan bir UV/VIS detektör olarak da görev yapar.',
      tip: 'Hem Lambert-Beer kanununu hem de "detektör olarak kullanılma" bilgisini belirt.'
    },

    // ==================== SPEKTROFOTOMETRE PDF (FINAL AĞIRLIKLI — 9 SORU) ====================
    {
      id: 'spek-1', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • Beer-Lambert & Grafik',
      q: 'Beer-Lambert teoreminin formülünü yazınız. Derişim–Absorbans grafiğinin yüksek derişimlerde neden doğrusal kalmayıp sabit bir değere yaklaştığını açıklayınız.',
      keyPoints: [
        'Formül: A = log(I₀ / I₁) (A: absorbans, I₀: gönderilen ışık şiddeti, I₁: küvetten geçen ışık şiddeti; ayrıca A = ε·b·c).',
        'Düşük ve orta derişimlerde derişim arttıkça absorbans doğrusal (lineer) olarak artar.',
        'Yüksek derişimlerde ise küvet içinde ışığın geçebileceği boş aralıklar tamamen moleküllerle dolar ve gönderilen ışığın tamamına yakını absorblanır.',
        'Bu nedenle grafik negatif eğimli bir artışla (eğrilerek) sabit bir maksimum değere yaklaşır.'
      ],
      modelAnswer: 'Beer-Lambert teoremine göre absorbans A = log(I₀ / I₁) formülü ile ifade edilir (I₀: örneğe gönderilen ışık şiddeti, I₁: örnekten geçen ışık şiddeti). Derişim-absorbans grafiği belirli bir derişime kadar lineer (doğrusal) artar. Ancak derişim çok yükseldiğinde çözeltide ışığın geçebileceği moleküller arası boşluklar tamamen dolar ve gelen ışığın neredeyse tamamı soğurulur; bu yüzden grafik lineerlikten saparak sabit bir değere yaklaşır.',
      tip: 'Formülü yaz + "ışığın geçeceği aralıkların moleküllerle dolması" açıklamasını mutlaka ver.'
    },
    {
      id: 'spek-2', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • Özel Dalga Boyları',
      q: 'Spektrofotometrede DNA, klorofil ve Bradford protein kompleksi hangi dalga boylarında ölçülür? Bradford yönteminde kullanılan protein standardının adını yazınız.',
      keyPoints: [
        'DNA → 260 nm.',
        'Klorofil → 700 nm.',
        'Bradford protein kompleksi → 595 nm.',
        'Bradford yönteminde standart protein olarak BSA (Bovine Serum Albumin / Sığır Serum Albümini) kullanılır.'
      ],
      modelAnswer: 'Spektrofotometrik ölçümlerde DNA 260 nm\'de, klorofil 700 nm\'de ve Bradford protein-boya kompleksi 595 nm dalga boyunda ölçülür. Bradford protein tayininde kalibrasyon standardı olarak BSA (Bovine Serum Albumin) kullanılır.',
      tip: 'Altın 3 sayı: 260 (DNA) — 595 (Bradford/BSA) — 700 (Klorofil).'
    },
    {
      id: 'spek-3', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • Referans (Blank) Çözelti',
      q: 'Spektrofotometrede referans (blank / kör) çözelti nedir, ne içerir ve neden referans olarak saf su yerine blank çözelti kullanılır?',
      keyPoints: [
        'Referans (blank) çözelti, içerisinde analiz edilecek hedef madde BULUNMAYAN; ancak çözücü (su), indikatör/reaktif ve varsa tamponu içeren çözeltidir.',
        'Ölçümden önce cihazı sıfırlamak (A = 0, %100 geçirgenlik) için kullanılır.',
        'Saf su kullanılmamasının nedeni: Örnek çözelti (reaktif/tampon dahil) ile saf su arasındaki absorbans farkı çok açılır ve ölçüm hassasiyeti düşer.',
        'Blank çözelti reaktif ve tamponun kendi absorbansını sıfırlayarak yalnızca hedef maddenin absorbansının yüksek kesinlikle ölçülmesini sağlar.'
      ],
      modelAnswer: 'Referans (blank/kör) çözelti, incelenecek analit dışındaki tüm bileşenleri (su, indikatör/reaktif ve varsa tampon) içeren çözeltidir ve cihazın ölçeğini A = 0 (%100 geçirgenlik) olarak sıfırlar. Referans olarak saf su kullanıldığında örnekteki reaktif ve tamponların soğurması yüzünden örnek ile saf su arasındaki absorbans farkı çok büyür ve ölçüm hassasiyeti azalır. Blank çözelti bu arka plan farkını ortadan kaldırarak daha kesin ve doğru sonuç verir.',
      tip: '"Hedef madde yok, su+indikatör+tampon var" ve "saf suyla fark açılır, hassasiyet düşer" cümleleri tam puandır.'
    },
    {
      id: 'spek-4', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • UV-GB & Vakumlu UV',
      q: 'UV-GB (Ultraviyole–Görünür Bölge) spektroskopisinin çalışma aralığı nedir? 200 nm altındaki ölçümlerde neden vakumlu UV cihazları kullanılır?',
      keyPoints: [
        'Moleküler absorpsiyon 160–780 nm aralığındadır (bağ elektronlarının uyarılmasına dayanır; fonksiyonel grup tanıma ve nicel tayin).',
        'Standart UV-GB cihazları 200–900 nm aralığında çalışır.',
        '200 nm\'nin altındaki dalga boylarında atmosferdeki azot (N₂) ve oksijen (O₂) gazları ışığı absorbe ettiği için standart cihazlarla ölçüm yapılamaz; bu yüzden havası alınmış vakumlu UV cihazları kullanılır.'
      ],
      modelAnswer: 'UV-GB spektroskopisi 160–780 nm aralığındaki bağ elektronlarının uyarılmasına dayanan moleküler absorpsiyonu inceler ve fonksiyonel grup tanımlama ile nicel tayinde kullanılır. Cihazlar genellikle 200–900 nm aralığında çalışır. 200 nm\'nin altında havada bulunan N₂ ve O₂ gazları UV ışığını kendileri absorbe edip ölçümü engellediği için bu bölgede vakumlu UV spektrofotometreleri kullanılır.',
      tip: '200 nm sınırını ve havadaki N₂ + O₂ gazlarının absorpsiyon yaptığını mutlaka yaz.'
    },
    {
      id: 'spek-5', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • Tek vs Çift Işınlı',
      q: 'Tek ışın yollu ve çift ışın yollu spektrofotometrelerin çalışma farkını ve çift ışın yollu cihazın avantajını açıklayınız.',
      keyPoints: [
        'Tek ışın yollu cihazda her yeni dalga boyunda önce kör/çözücüye karşı %0 ve %100 geçirgenlik ayarı tekrar yapılır, ardından örnek ölçülür.',
        'Çift ışın yollu cihazda monokromatörden çıkan ışık eşit şiddette iki ayrı demete bölünür; biri örneğe diğeri aynı anda çözücüye (referansa) gönderilir.',
        'Avantajı: Sürekli eş zamanlı karşılaştırma yapar, ölçüm süresini kısaltır ve ışık kaynağı dalgalanmalarından kaynaklanan hataları azaltır.'
      ],
      modelAnswer: 'Tek ışın yollu spektrofotometrede tek bir ışık yolu vardır; bu nedenle ölçülen her dalga boyunda önce çözücü (blank) yerleştirilip %0 ve %100 geçirgenlik ayarı yeniden yapılır, sonra örnek okunur. Çift ışın yollu cihazda ise monokromatörden çıkan ışın eşit şiddette iki demete ayrılır ve aynı anda hem örneğe hem referansa gönderilir. Bu sayede sürekli karşılaştırma yapılır ve ölçüm süresi önemli ölçüde kısalır.',
      tip: 'Tek ışınlı = her dalga boyunda yeniden sıfırlama; Çift ışınlı = iki eşit demet, eş zamanlı ölçüm.'
    },
    {
      id: 'spek-6', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • Işıma Kaynağı Şartları',
      q: 'Bir spektrofotometrede kullanılan ışıma kaynağının sahip olması gereken 3 temel özelliği yazınız. UV ve görünür bölgede kullanılan lambaların dalga boyu aralıklarını belirtiniz.',
      keyPoints: [
        '3 temel özellik: 1) Enerjisi (şiddeti) büyük olmalı, 2) Sürekli bir spektrum vermeli, 3) Yaydığı enerji zamanla sabit kalmalı.',
        'UV bölge: Döteryum lambası (160–360 nm).',
        'Görünür ve yakın IR bölge: Tungsten halojen veya Ksenon ark lambası (320–2500 nm).'
      ],
      modelAnswer: 'Spektrofotometre ışıma kaynağının 3 temel özelliği olmalıdır: 1. Yeterince büyük enerjiye sahip olması, 2. İlgili bölgede sürekli spektrum vermesi, 3. Enerjisinin zaman boyunca sabit kalması. UV bölgede 160–360 nm aralığında Döteryum lambası; görünür bölgede ise 320–2500 nm aralığında Tungsten halojen (veya Ksenon ark) lambası kullanılır.',
      tip: '3 şart: Büyük enerji + Sürekli spektrum + Sabit enerji. Sayılar: 160–360 nm ve 320–2500 nm.'
    },
    {
      id: 'spek-7', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • Monokromatör Yapısı',
      q: 'Monokromatörün görevi nedir ve hangi 3 ana kısımdan oluşur? Dispersiyon sisteminde kullanılan elemanları yazınız.',
      keyPoints: [
        'Görevi: Işın kaynağından gelen çok dalga boylu (polikromatik) ışıktan istenilen dar dalga boyundaki (monokromatik) ışığı ayırmaktır.',
        '3 ana kısmı: 1) Giriş ve çıkış yarıkları (aralıkları), 2) Mercek (veya ayna) sistemi, 3) Dispersiyon (dağıtma) sistemi.',
        'Dispersiyon sistemi olarak prizma veya optik ağ (grating) kullanılır.'
      ],
      modelAnswer: 'Monokromatör, kaynaktan gelen çok dalga boylu ışığı bileşenlerine ayırıp yalnızca seçilen dalga boyundaki ışının örneğe gitmesini sağlar. 3 ana kısımdan oluşur: 1. Giriş-çıkış aralıkları (yarıklar), 2. Mercek sistemi, 3. Prizma veya optik ağdan oluşan dispersiyon sistemi.',
      tip: '3 parça: Giriş-çıkış aralığı + Mercek sistemi + Dispersiyon (Prizma / Optik ağ).'
    },
    {
      id: 'spek-8', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • Optik Ağlar',
      q: 'Monokromatörlerde kullanılan optik ağ (grating) çeşitlerini açıklayınız ve dalga boyu eşitliğini yazınız.',
      keyPoints: [
        '1. Geçirgen optik ağlar: Saydam cam yüzey üzerine eşit aralıklarla çok sayıda ince çizgi çizilerek (cm\'de yaklaşık 6000 çizgi) elde edilir.',
        '2. Yansıtma optik ağları: Cilalı ve oluklu metal bir yüzey üzerine ışığın yansıtılması prensibiyle çalışır.',
        'Eşitlik: λ = d · (sin α + sin β) / n  (λ: dalga boyu, d: çizgi aralığı, α/β: geliş ve kırınım açıları, n: mertebe).'
      ],
      modelAnswer: 'Optik ağlar iki çeşittir: 1. Geçirgen optik ağlar; saydam bir cam yüzey üzerine santimetrede yaklaşık 6000 adet eşit aralıklı çizgi açılmasıyla oluşturulur. 2. Yansıtma optik ağları; cilalı ve oluklu metal yüzeylerden ışığın yansıyarak kırınıma uğramasıyla çalışır. Dalga boyu ilişkisi λ = d·(sin α + sin β) / n formülü ile ifade edilir.',
      tip: 'Geçirgen (cam, ~6000 çizgi/cm) vs Yansıtma (oluklu metal) ve λ = d(sinα + sinβ)/n.'
    },
    {
      id: 'spek-9', pdf: 'spek', phase: 'final', points: 10, tag: 'Spek PDF • Hesaplama',
      q: '[Hesaplama] Bir spektrofotometrede örneğe gönderilen ışık şiddeti I₀ = 100 birim, küvetten geçen ışık şiddeti I₁ = 10 birim olarak ölçülmüştür. Beer-Lambert bağıntısına göre örneğin absorbansını (A) ve yüzde geçirgenliğini (%T) hesaplayınız.',
      keyPoints: [
        'Geçirgenlik: T = I₁ / I₀ = 10 / 100 = 0,10 → %T = %10.',
        'Absorbans formülü: A = log(I₀ / I₁) = log(100 / 10) = log(10).',
        'Sonuç: A = 1,0.'
      ],
      modelAnswer: 'Verilenler: I₀ = 100, I₁ = 10.\n1) Yüzde geçirgenlik: %T = (I₁ / I₀) × 100 = (10 / 100) × 100 = %10.\n2) Beer-Lambert formülü: A = log(I₀ / I₁) = log(100 / 10) = log(10) = 1.\nSonuç olarak örneğin absorbansı 1,0; geçirgenliği ise %10\'dur.',
      tip: 'I₁/I₀ = 0,1 ise A = 1; I₁/I₀ = 0,01 ise A = 2; I₁ = I₀ (%100 geçirgenlik) ise A = 0!'
    },

    // ==================== KROMATOGRAFİ PDF (FINAL AĞIRLIKLI — 13 SORU) ====================
    {
      id: 'krom-1', pdf: 'krom', phase: 'final', points: 10, tag: 'Kromatografi • Tanım & Tarihçe',
      q: 'Kromatografi nedir, kelime kökeni nereden gelir ve ilk kez kim tarafından hangi amaçla uygulanmıştır? Kromatografinin 3 ana unsurunu yazınız.',
      keyPoints: [
        'Tanım: Bir karışımdaki bileşiklerin sabit faz ve hareketli faz arasında farklı oranlarda dağılmasına/etkileşmesine göre ayrılması, saflaştırılması ve tanımlanması tekniğidir.',
        'Köken & Tarihçe: Yunanca chroma (renk) ve graphein (yazmak). İlk kez 1903 yılında Rus botanikçi Mikhail Tsvett tarafından bitki pigmentlerini adsorpsiyon kromatografisiyle ayırmak için kullanılmıştır.',
        '3 ana unsur: 1) Sabit (durgun/stationary) faz, 2) Hareketli (mobil/sürükleyici) faz, 3) Bileşenlerin fazlarla etkileşim türü (adsorpsiyon ve çözünürlük).'
      ],
      modelAnswer: 'Kromatografi, bir karışımdaki bileşiklerin sabit (durgun) ve hareketli (mobil) fazlar arasında farklı dağılım ve etkileşim göstermelerine dayanarak ayrılması, saflaştırılması ve tanımlanması yöntemidir. Adı Yunanca chroma (renk) ve graphein (yazmak) sözcüklerinden gelir; ilk kez 1903 yılında Rus botanikçi Mikhail Tsvett bitki pigmentlerini ayırırken kullanmıştır. 3 ana unsuru: 1. Sabit faz (katı veya katı destek üzerindeki sıvı), 2. Hareketli faz (sıvı veya gaz), 3. Etkileşim türüdür (yüzey tutunması/adsorpsiyon ve çözünürlük).',
      tip: 'Mikhail Tsvett (1903), chroma+graphein ve 3 unsur (sabit faz, hareketli faz, etkileşim).'
    },
    {
      id: 'krom-2', pdf: 'krom', phase: 'final', points: 15, tag: 'Kromatografi • Sınıflandırma',
      q: 'Kromatografi yöntemleri a) ayrılma mekanizmasına göre, b) uygulama biçimine göre, c) faz tiplerine göre nasıl sınıflandırılır?',
      keyPoints: [
        'a) Ayrılma mekanizmasına göre: Adsorpsiyon, Dağılma (partisyon), İyon değiştirme, Jel filtrasyon (moleküler eleme), İyon çifti ve Afinite kromatografisi.',
        'b) Uygulama biçimine göre: Düzlemsel kromatografi (Kağıt, İnce Tabaka/TLC) ve Kolon kromatografisi (GC, HPLC, Süperkritik akışkan).',
        'c) Faz tiplerine göre: Sıvı kromatografisi (Sıvı-Katı, Sıvı-Sıvı) ve Gaz kromatografisi (Gaz-Katı, Gaz-Sıvı).'
      ],
      modelAnswer: 'a) Ayrılma mekanizmasına göre: Adsorpsiyon, dağılma, iyon değiştirme, jel filtrasyon (moleküler eleme), iyon çifti ve afinite kromatografisi.\nb) Uygulama biçimine göre: Düzlemsel (Kağıt ve İnce Tabaka/TLC) ile Kolon (GC, HPLC, Süperkritik akışkan) kromatografisi.\nc) Faz tiplerine göre: Sıvı kromatografisi (Sıvı-Katı, Sıvı-Sıvı) ve Gaz kromatografisi (Gaz-Katı, Gaz-Sıvı).',
      tip: '3 eksen: Mekanizma (6 tür), Uygulama (Düzlemsel vs Kolon), Faz (Sıvı vs Gaz).'
    },
    {
      id: 'krom-3', pdf: 'krom', phase: 'final', points: 10, tag: 'Kromatografi • Pigmentler',
      q: 'Bitki dokularında polar ve apolar pigmentler nerede bulunur? Kromatografide ayrılan başlıca fotosentetik pigmentleri renkleriyle birlikte yazınız ve Feofitin A\'nın nasıl oluştuğunu açıklayınız.',
      keyPoints: [
        'Polar pigmentler merkezi vakuolde, apolar pigmentler plastid membranında yer alır.',
        'Pigmentler ve renkleri: Karotenler (sarı-turuncu), Feofitin A (gri, yoğun), Feofitin B (gri, sadece UV altında), Klorofil A (mavi-yeşil), Klorofil B (zeytin yeşili), Ksantofiller (sarı — lutein, violoksantin).',
        'Feofitin A: Pişmiş veya asidik ortamdaki yeşil bitkilerde klorofil molekülünün yapısından magnezyum (Mg) atomunun uzaklaşmasıyla oluşan yıkım ürünüdür.'
      ],
      modelAnswer: 'Bitki hücrelerinde polar pigmentler merkezi vakuolde, apolar pigmentler ise plastid membranlarında bulunur. Kromatogramda ayrılan başlıca pigmentler: Karotenler (sarı-turuncu), Feofitin A (yoğun gri), Feofitin B (gri, yalnızca UV\'de görünür), Klorofil A (mavi-yeşil), Klorofil B (zeytin yeşili) ve Ksantofillerdir (sarı; violoksantin, lutein). Feofitin A, yeşil bitkiler pişirildiğinde veya bozunduğunda klorofil molekülünden merkezdeki Mg atomunun ayrılmasıyla oluşan yıkım ürünüdür.',
      tip: 'Klorofil A = mavi-yeşil, Klorofil B = zeytin yeşili, Feofitin A = klorofilden Mg kopması (gri).'
    },
    {
      id: 'krom-4', pdf: 'krom', phase: 'final', points: 10, tag: 'Kromatografi • İTK (TLC) & Polarite',
      q: 'İnce Tabaka Kromatografisinin (İTK / TLC) çalışma prensibini açıklayınız. Sabit faz olarak silika jel kullanıldığında apolar ve polar maddelerin ilerleme hızları nasıl farklılaşır?',
      keyPoints: [
        'TLC, bir katı-sıvı adsorpsiyon kromatografisidir.',
        'Sabit faz: Cam/alüminyum plaka üzerine ince tabaka halinde kaplanmış POLAR silika jel (silisilik asit).',
        'Daha apolar maddeler (örneğin karotenler) polar silika jele çok az tutunur ve mobil faz ile birlikte DAHA HIZLI ilerler (yüksek Rf).',
        'Daha polar maddeler silika jel yüzeyine güçlü biçimde adsorbe olur ve DAHA YAVAŞ ilerler (düşük Rf).'
      ],
      modelAnswer: 'İnce Tabaka Kromatografisi (İTK/TLC), cam plaka üzerine kaplanmış ince polar silika jel (silisilik asit) tabakasının sabit faz olarak kullanıldığı bir katı-sıvı adsorpsiyon kromatografisidir. Mobil faz kapiler etkiyle plaka boyunca yukarı yükselirken örnek bileşenlerini sürükler. Apolar bileşikler polar silika jele zayıf tutunduğu için mobil faz içinde hızla yukarı taşınır; polar bileşikler ise silika jele kuvvetle tutunduğundan daha yavaş ilerler ve alt kısımlarda kalır.',
      tip: 'Altın kural: Silika jel POLARdır → Polar olan tutunur (yavaş, düşük Rf), Apolar olan kaçar (hızlı, yüksek Rf)!'
    },
    {
      id: 'krom-5', pdf: 'krom', phase: 'final', points: 10, tag: 'Kromatografi • Renksiz Lekeler & Kağıt',
      q: 'TLC plakasında gözle görülemeyen renksiz maddeler nasıl görünür hale getirilir? Kağıt kromatografisinde kullanılan kağıt, ekstre çözücüsü ve mobil faz nedir?',
      keyPoints: [
        'Renksiz bileşiklerin TLC\'de görüntülenmesi: UV ışığı (254 nm), lipidler için rhodamin veya iyot buharı, aminoasitler için ninhidrin spreyi.',
        'Kağıt kromatografisi: Whatman No:1 kromatografi kağıdı kullanılır.',
        'Bitki örneği %95 etil alkol ile sıcak su banyosunda ekstre edilir; başlangıç çizgisi alt uçtan 2 cm yukarı çizilir ve her damlatmadan önce kurutulur.',
        'Mobil faz olarak benzen kullanılır.'
      ],
      modelAnswer: 'TLC\'de renksiz maddeleri görünür kılmak için 254 nm UV ışığı kullanılır; ayrıca lipidler için rhodamin veya iyot buharı, aminoasitler için ninhidrin spreyi uygulanır. Kağıt kromatografisinde ise Whatman No:1 kağıt kullanılır; alt kenardan 2 cm yukarı başlangıç çizgisi çizilerek %95 etil alkol ile sıcak su banyosunda hazırlanmış ekstre her damla kurutularak uygulanır ve mobil faz olarak benzen kullanılır.',
      tip: 'UV 254 nm • Lipid = İyot/Rhodamin • Aminoasit = Ninhidrin • Kağıt = Whatman No:1 + Benzen + 2 cm.'
    },
    {
      id: 'krom-6', pdf: 'krom', phase: 'final', points: 15, tag: 'Kromatografi • Rf Hesaplama',
      q: '[Hesaplama] Rf (Retention Factor / Alıkonma Faktörü) nedir, formülünü yazınız ve Rf değerini etkileyen 2 faktörü belirtiniz. Bir TLC plakasında çözücü önü başlangıç çizgisinden 7,7 cm ilerlerken A lekesi 1,4 cm, B lekesi 6,0 cm ilerlemiştir. Her iki maddenin Rf değerini hesaplayıp hangisinin daha apolar olduğunu belirtiniz.',
      keyPoints: [
        'Rf = (Başlangıçtan lekenin merkezine olan mesafe) / (Başlangıçtan çözücünün gittiği toplam mesafe).',
        'Aynı koşullarda her madde için karakteristiktir (daima 0 ile 1 arasındadır); sıcaklık ve mobil faz bileşimi Rf değerini etkiler.',
        'Rf(A) = 1,4 / 7,7 ≈ 0,18.',
        'Rf(B) = 6,0 / 7,7 ≈ 0,78.',
        'Polar silika jel plakada daha hızlı ilerleyen B maddesi (Rf = 0,78) daha apolardır; A maddesi (Rf = 0,18) daha polardır.'
      ],
      modelAnswer: 'Rf (Retention Factor), bir maddenin kromatografi plakasındaki göreceli ilerleme oranıdır ve aynı koşullarda o madde için karakteristiktir.\nFormül: Rf = (Lekenin başlangıçtan merkeze uzaklığı) / (Çözücünün başlangıçtan aldığı mesafe).\nRf değerini etkileyen başlıca faktörler sıcaklık ve mobil fazın bileşimidir.\nHesaplama:\n• Rf(A) = 1,4 / 7,7 = 0,18\n• Rf(B) = 6,0 / 7,7 = 0,78\nPolar silika jel sabit fazında daha az tutunup daha uzağa giden B maddesi (Rf = 0,78) daha apolardır.',
      tip: 'Bu sayılar (1,4 / 7,7 = 0,18 ve 6,0 / 7,7 = 0,78) doğrudan ders slaytındaki örnekten geliyor!'
    },
    {
      id: 'krom-7', pdf: 'krom', phase: 'final', points: 10, tag: 'Kromatografi • Kolon Kromatografisi',
      q: 'Kolon kromatografisi ile bitki pigmentlerinin ayrılmasında kullanılan sabit faz ve mobil faz nedir? Kolonu ilk terk eden pigment hangisidir ve neden?',
      keyPoints: [
        'Sabit faz: Cam kolon içerisine doldurulmuş polar silika jel.',
        'Mobil faz: Hekzan : Aseton (70 : 30) karışımı.',
        'Kolonu ilk terk eden pigment: Karoten (sarı-turuncu bant).',
        'Nedeni: Karoten en apolar pigmenttir; polar silika jele en az tutunur, mobil fazda hızlı ilerleyip ilk fraksiyon olarak toplanır; ardından klorofil ve diğer daha polar bantlar gelir.'
      ],
      modelAnswer: 'Pigment ayrımına yönelik kolon kromatografisinde cam kolon içine sabit faz olarak polar silika jel doldurulur, mobil faz olarak ise hekzan:aseton (70:30) karışımı kullanılır. Kolonda en hızlı ilerleyip kolonu ilk terk eden pigment karotendir; çünkü karoten en apolar yapıda olduğu için polar silika jele çok zayıf tutunur. Ardından daha polar olan klorofil ve ksantofil bantları ayrı fraksiyonlar halinde toplanır.',
      tip: 'Hekzan:Aseton (70:30) oranı ve "ilk çıkan = apolar karoten" bilgisi klasik sınav favorisidir.'
    },
    {
      id: 'krom-8', pdf: 'krom', phase: 'final', points: 15, tag: 'Kromatografi • Gaz Kromatografisi (GC)',
      q: 'Gaz Kromatografisi (GC) hangi özellikteki bileşiklerin analizinde kullanılır? GC cihazının 5 temel bileşenini görevleriyle birlikte yazınız.',
      keyPoints: [
        'Uygun maddeler: Uçucu (buharlaşabilen) gaz, sıvı veya katılar ve düşük polariteli (apolar) bileşikler; yüksek kolon sıcaklığına dayanıklı olmalıdır.',
        '1. Taşıyıcı gaz (mobil faz): Örneği kolondan taşıyan inert gaz (He, N₂ veya H₂).',
        '2. Enjektör: Numuneyi sisteme verip yüksek sıcaklıkla hızla buharlaştırır.',
        '3. Kolon: Sabit fazı içerir ve bileşenlerin ayrılmasını sağlar.',
        '4. Kolon fırını: Sıcaklığı izotermal (sabit) veya sıcaklık programlamalı olarak hassas biçimde kontrol eder.',
        '5. Dedektör: Kolondan ayrılıp çıkan bileşenleri algılayarak elektrik sinyaline/kromatograma dönüştürür.'
      ],
      modelAnswer: 'Gaz Kromatografisi (GC), yüksek sıcaklıkta bozunmadan buharlaşabilen uçucu maddeler ile düşük polariteli (apolar) bileşiklerin ayrılması ve analizinde kullanılır.\n5 temel bileşeni:\n1. Taşıyıcı gaz: Örneği kolondan sürükleyen inert mobil fazdır (He, N₂, H₂).\n2. Enjektör: Örneği sisteme enjekte eder ve anında buharlaştırır.\n3. Kolon: Sabit fazı barındıran, ayrımın gerçekleştiği bölümdür.\n4. Kolon fırını: İzotermal veya sıcaklık programlı çalışma için kolon sıcaklığını kontrol eder.\n5. Dedektör: Ayrılan bileşenleri algılayıp sinyale dönüştürür.',
      tip: 'Taşıyıcı gaz örnekleri (He, N₂, H₂) ve fırının "izotermal / sıcaklık programlamalı" çalışmasını mutlaka yaz.'
    },
    {
      id: 'krom-9', pdf: 'krom', phase: 'final', points: 15, tag: 'Kromatografi • GC Dedektörleri',
      q: 'Gaz Kromatografisinde (GC) kullanılan FID, TCD, ECD ve MS dedektörlerinin açılımlarını, hassas oldukları bileşik gruplarını ve temel işlevlerini karşılaştırınız.',
      keyPoints: [
        'FID (Alev İyonizasyon Dedektörü): Organik bileşiklere çok duyarlıdır; temel olarak "Ne kadar var?" (miktar tayini) sorusunu yanıtlar.',
        'TCD (Termal İletkenlik Dedektörü): Genel amaçlı (evrensel) dedektördür; hemen her gaz/bileşiği ısıl iletkenlik farkıyla algılar.',
        'ECD (Elektron Yakalama Dedektörü): Halojenli (Cl, Br, F içeren) ve elektronegatif bileşiklere (pestisit vb.) son derece duyarlıdır.',
        'MS (Kütle Spektrometresi): Bileşikleri kütle/yük oranına göre iyonlaştırıp tanımlar ve yapısal bilgi verir; "Bu madde ne?" sorusunu yanıtlar.'
      ],
      modelAnswer: '• FID (Alev İyonizasyon Dedektörü): Organik bileşiklerin miktar tayininde çok yaygın kullanılır ("Ne kadar var?").\n• TCD (Termal İletkenlik Dedektörü): Organik ve inorganik birçok bileşiği algılayabilen genel amaçlı dedektördür.\n• ECD (Elektron Yakalama Dedektörü): Özellikle halojenli bileşiklere (örneğin klorlu pestisitlere) karşı çok yüksek duyarlılığa sahiptir.\n• MS (Kütle Spektrometresi): Kesin tanımlama ve yapısal bilgi sağlar ("Bu madde ne?").',
      tip: 'Kısa kod: FID = Organik/Miktar, TCD = Genel, ECD = Halojenli, MS = Kimlik/Yapı!'
    },
    {
      id: 'krom-10', pdf: 'krom', phase: 'final', points: 15, tag: 'Kromatografi • HPLC',
      q: 'HPLC (Yüksek Basınçlı Sıvı Kromatografisi) nedir? GC\'den farklı olarak hangi tür maddelerin analizinde tercih edilir? Temel bileşenlerini ve çıkış sırası prensibini yazınız.',
      keyPoints: [
        'Hareketli fazın sıvı (hekzan, aseton, asetonitril, metanol vb.) olduğu ve yüksek basınçlı pompayla kolondan geçirildiği kolon kromatografisidir; sabit faz silika veya ters fazda ODS\'dir.',
        'GC\'den farkı: Uçucu OLMAYAN, ısıya duyarlı (sıcakta bozunan), yüksek molekül ağırlıklı ve suda çözünen (polar) ilaç, protein, metabolit gibi bileşikler için idealdir.',
        'Bileşenleri: Mobil faz rezervuarı, yüksek basınçlı pompa, enjektör, kolon, dedektör (UV/DAD, floresans) ve veri işleme sistemi.',
        'Çıkış prensibi: Sabit faz ile güçlü etkileşen maddeler kolonda daha uzun tutulup GEÇ çıkar; hareketli fazı seven maddeler ERKEN çıkar.'
      ],
      modelAnswer: 'HPLC, sıvı mobil fazın (metanol, asetonitril, aseton, hekzan vb.) yüksek basınç altında sabit faz (silika veya ters faz ODS) dolu kolondan geçirildiği kromatografi tekniğidir. GC\'nin aksine buharlaştırılamayan (uçucu olmayan), ısıya duyarlı, yüksek molekül ağırlıklı ve suda çözünen polar ilaç/metabolitlerin analizinde kullanılır. Başlıca bileşenleri mobil faz rezervuarı, yüksek basınç pompası, enjektör, kolon, dedektör (UV/DAD, floresans) ve veri sistemidir. Sabit fazla güçlü etkileşen bileşenler geç, hareketli fazla daha çok etkileşen bileşenler erken çıkar.',
      tip: 'GC = uçucu/apolar/yüksek ısı; HPLC = uçucu olmayan/ısıya duyarlı/polar/yüksek MA. Sabit faz: silika veya ODS.'
    },
    {
      id: 'krom-11', pdf: 'krom', phase: 'final', points: 15, tag: 'Kromatografi • LC-MS vs HPLC',
      q: 'LC-MS sisteminin çalışma prensibini açıklayınız. HPLC ile LC-MS yöntemlerini duyarlılık, tanımlama gücü, maliyet ve kullanım alanları bakımından karşılaştırınız.',
      keyPoints: [
        'LC-MS prensibi: Sıvı kromatografi (LC) karışımdaki bileşikleri ayırır; ardından Kütle Spektrometresi (MS) bunları iyonlaştırarak kütle/yük oranına (m/z) göre tespit eder.',
        'LC-MS avantajları: Çok yüksek duyarlılık ve seçicilik, eser düzey analiz (mikotoksin, pestisit, veteriner ilaç kalıntıları), m/z ile kesin kimlik doğrulama (MS/MS ile yapısal bilgi).',
        'HPLC vs LC-MS: HPLC daha ekonomik ve rutin miktar tayinleri için uygundur (yalnızca alıkonma zamanı/UV verir); LC-MS daha pahalı ve uzmanlık gerektirir ancak eser düzeyde ve kesin tanımlamada üstündür.'
      ],
      modelAnswer: 'LC-MS sisteminde önce Sıvı Kromatografi (LC) bileşenleri ayırır, ardından kolondan çıkan moleküller Kütle Spektrometresi (MS) tarafından iyonlaştırılarak kütle/yük (m/z) oranlarına göre ayrılıp tespit edilir.\nKarşılaştırma:\n• HPLC: Daha düşük maliyetlidir, rutin kalite kontrol ve konsantrasyon (miktar) tayininde yaygındır; ancak yalnızca UV/floresans ve alıkonma süresiyle sınırlı tanımlama sağlar.\n• LC-MS: Daha maliyetlidir ama son derece yüksek duyarlılık ve seçicilik sunar; mikotoksin, pestisit ve veteriner ilaç kalıntısı gibi eser düzey analizlerde m/z (ve MS/MS) verisiyle kesin kimlik doğrulama ve yapısal bilgi sağlar.',
      tip: 'm/z oranı + eser düzey örnekleri (mikotoksin, pestisit, veteriner ilaç kalıntısı) + maliyet/rutin vs kesin tanımlama!'
    },
    {
      id: 'krom-12', pdf: 'krom', phase: 'final', points: 10, tag: 'Kromatografi • GC vs HPLC',
      q: 'Isıya duyarlı, suda iyi çözünen, yüksek molekül ağırlıklı bir antibiyotik etken maddesi ile uçucu, apolar bir esansiyel yağ bileşeni için ayrı ayrı hangi kromatografi yöntemini (GC veya HPLC) seçersiniz? Gerekçesiyle yazınız.',
      keyPoints: [
        'Isıya duyarlı, suda çözünen, yüksek molekül ağırlıklı antibiyotik → HPLC seçilir (oda sıcaklığına yakın sıvı mobil fazda çalışır, ısı bozunması olmaz, polar/uçucu olmayan maddelere uygundur).',
        'Uçucu, apolar esansiyel yağ bileşeni → GC seçilir (yüksek sıcaklıkta kolayca buharlaşır, düşük polariteli uçucu bileşikler gaz mobil fazda mükemmel ayrılır).'
      ],
      modelAnswer: 'Isıya duyarlı, suda çözünen ve yüksek molekül ağırlıklı antibiyotik için HPLC seçilmelidir; çünkü HPLC buharlaştırma gerektirmez, yüksek sıcaklık kullanmadan sıvı mobil faz ile polar ve ısıya hassas molekülleri bozmadan ayırır. Uçucu ve apolar esansiyel yağ bileşeni için ise GC (Gaz Kromatografisi) seçilmelidir; çünkü bu bileşikler kolayca buharlaşır ve düşük polariteli uçucu bileşiklerin analizinde GC en yüksek ayırma gücünü verir.',
      tip: 'Sınavda hoca sıkça böyle "hangi cihazı seçersin?" şeklinde yorum/uygulama sorusu sorar.'
    },
    {
      id: 'krom-13', pdf: 'krom', phase: 'final', points: 10, tag: 'Kromatografi • Analitik Yöntem Özeti',
      q: 'Modern analitik laboratuvarlarda kullanılan enstrümantal yöntemleri 3 ana başlık (kromatografik, moleküler spektroskopik, atomik/elementel) altında örnek cihazlarla gruplandırınız.',
      keyPoints: [
        '1. Kromatografik yöntemler (ayırma + analiz): GC, HPLC, LC-MS.',
        '2. Moleküler spektroskopik yöntemler: UV-Vis spektrofotometri, FTIR.',
        '3. Atomik spektrometrik / elementel analiz yöntemleri: AAS, ICP-OES, ICP-MS.'
      ],
      modelAnswer: 'Modern enstrümantal yöntemler 3 ana grupta özetlenir:\n1. Kromatografik yöntemler: GC, HPLC, LC-MS.\n2. Moleküler spektroskopik yöntemler: UV-Vis, FTIR.\n3. Atomik spektrometrik (elementel) yöntemler: AAS, ICP-OES, ICP-MS.',
      tip: 'Kromatografi PDF\'inin son slaytındaki özet tablodur — ezberlemesi kolay, çıkarsa net 10 puan!'
    },

    // ==================== LAB T1 (VİZE — 3 SORU) ====================
    {
      id: 't1-1', pdf: 't1', phase: 'vize', points: 10, tag: 'Lab T1 • Biyoteknoloji',
      q: 'Biyoteknolojiyi tanımlayınız. Geleneksel biyoteknoloji ile modern biyoteknoloji arasındaki temel farkı örneklerle açıklayınız.',
      keyPoints: [
        'Tanım: Canlı organizmaları veya hücresel/biyomoleküler süreçleri insan yaşamını iyileştiren faydalı ürün ve teknolojiler geliştirmek için kullanma bilimidir.',
        'Geleneksel biyoteknoloji: Yaklaşık 6000 yıldır uygulanan ekmek, peynir, yoğurt, sirke gibi doğal fermantasyon süreçlerine dayanır.',
        'Modern biyoteknoloji: Genetik mühendisliği, gen birleştirme ve rekombinant organizmalar oluşturarak doğrudan genetik düzeyde müdahale içerir.'
      ],
      modelAnswer: 'Biyoteknoloji, canlı organizmaları ya da onların hücresel ve biyomoleküler süreçlerini yararlı ürünler ve teknolojiler üretmek amacıyla kullanmaktır. Geleneksel biyoteknoloji yaklaşık 6000 yıldır bilinen ekmek ve peynir yapımı gibi doğal mikroorganizma süreçlerini kullanırken; modern biyoteknoloji genetik mühendisliği teknikleriyle gen birleştirme ve rekombinant organizmalar geliştirmeye dayanır.',
      tip: 'Geleneksel = 6000 yıllık ekmek/peynir; Modern = genetik mühendisliği / rekombinant organizmalar.'
    },
    {
      id: 't1-2', pdf: 't1', phase: 'vize', points: 10, tag: 'Lab T1 • 3 Ana Katkı Alanı',
      q: 'Biyoteknolojinin insanlığa sağladığı 3 ana katkı alanını (iyileştirme, yakıt, besleme) örneklerle açıklayınız.',
      keyPoints: [
        '1. Dünyayı iyileştirmek (Sağlık): Hastalıkların tanı ve tedavisi, aşılar, kişiselleştirilmiş tedaviler.',
        '2. Dünyaya yakıt sağlamak (Endüstri/Enerji): Enzim ve maya biyokatalizörleri, biyoyakıt üretimi, daha düşük sıcaklıkta çalışma, enerji tasarrufu ve atık azaltma.',
        '3. Dünyayı beslemek (Tarım/Gıda): Böcek ve herbisite dirençli bitkiler, yüksek verim, daha az pestisit, mikotoksinsiz güvenli gıda ve iyileştirilmiş besin profili.'
      ],
      modelAnswer: 'Biyoteknolojinin 3 temel katkı alanı şunlardır:\n1. Dünyayı iyileştirmek: Yeni aşılar, hastalık tedavileri ve kişiselleştirilmiş tıp uygulamaları.\n2. Yakıt sağlamak: Enzim ve maya biyokatalizörleri ile biyoyakıt üretimi, düşük sıcaklıkta üretimle enerji tasarrufu ve endüstriyel atıkların azaltılması.\n3. Beslemek: Böcek ve herbisit direncine sahip yüksek verimli ürünler, pestisit kullanımının azaltılması, mikotoksinsiz ve besin değeri artırılmış gıdalar.',
      tip: '3 başlık: İyileştirmek (Sağlık) • Yakıt sağlamak (Enerji/Enzim) • Beslemek (Tarım/Gıda).'
    },
    {
      id: 't1-3', pdf: 't1', phase: 'vize', points: 10, tag: 'Lab T1 • Güvenlik Temeli',
      q: 'Laboratuvar kazalarının en temel nedeni nedir? Laboratuvar güvenliği açısından çalışanların temel sorumlulukları nelerdir?',
      keyPoints: [
        'Laboratuvar kazalarının çok azı teknik arızalardan, büyük bölümü ise insan hatalarından (dikkatsizlik, kurallara uymama, bilgisizlik) kaynaklanır.',
        'Çalışanlar deney öncesi hazırlıklı olmalı, güvenlik kurallarını eksiksiz uygulamalı, kişisel koruyucu ekipman kullanmalı ve disiplinli çalışmalıdır.'
      ],
      modelAnswer: 'Laboratuvar kazalarının yalnızca küçük bir bölümü teknik arızalardan kaynaklanır; kazaların büyük çoğunluğu ihmal, dikkatsizlik ve kurallara uymama gibi insan hatalarından meydana gelir. Bu nedenle her çalışanın güvenlik kurallarını bilmesi, kişisel koruyucu donanım kullanması ve deney prosedürlerine disiplinle uyması zorunludur.',
      tip: '"Büyük bölümü insan hatalarından kaynaklanır" ifadesi T1\'in en kritik cümlesidir.'
    },

    // ==================== LAB T2 (VİZE — 5 SORU) ====================
    {
      id: 't2-1', pdf: 't2', phase: 'vize', points: 10, tag: 'Lab T2 • Asit Seyreltme & Cıva',
      q: 'Laboratuvarda a) derişik asit/baz seyreltirken, b) cıva döküldüğünde nasıl davranılmalıdır? Gerekçeleriyle açıklayınız.',
      keyPoints: [
        'a) Asit/baz seyreltirken DAİMA suyun üzerine yavaşça asit/baz eklenir; asla asidin üzerine su dökülmez (şiddetli ekzotermik tepkime ve sıçrama/yanık tehlikesi).',
        'b) Cıva döküldüğünde kesinlikle lavaboya veya çöpe atılmaz; üzerine toz kükürt serpilerek cıvanın buharlaşması engellenip zararsız sülfür bileşiğine dönüştürülür ve uygun atık olarak toplanır.'
      ],
      modelAnswer: 'a) Derişik asit veya baz seyreltilirken daima suyun üzerine yavaş yavaş ve karıştırarak asit eklenir; asla asidin üzerine su konulmaz. Aksi halde ani ısı açığa çıkarak çözeltinin kaynayıp sıçramasına ve ağır yanıklara yol açar.\nb) Cıva döküldüğünde çöpe veya lavaboya atılmaz; toksik cıva buharını önlemek için dökülen alana toz kükürt serpilir ve uygun şekilde toplanıp imha edilir.',
      tip: 'SUYUN ÜZERİNE ASİT (S→A) ve CIVA DÖKÜLMESİ → TOZ KÜKÜRT!'
    },
    {
      id: 't2-2', pdf: 't2', phase: 'vize', points: 10, tag: 'Lab T2 • Güvenli Çalışma Kuralları',
      q: 'Laboratuvarda uyulması gereken temel güvenlik kurallarından 8 tanesini (sıcaklık, giyim, pipet, şişe, ısıtma, çeker ocak vb.) yazınız.',
      keyPoints: [
        'Laboratuvar sabit 20°C sıcaklıkta tutulmalı, duş ve göz yıkama düzeneği bulunmalıdır.',
        'Tek başına çalışılmamalı; beyaz uzun önlük, kapalı ayakkabı, koruyucu gözlük takılmalı ve uzun saçlar toplanmalıdır.',
        'Yeme-içme yasaktır; pipetle sıvı asla ağızla çekilmez, puar kullanılır.',
        'Şişelerde 1/4 genişleme payı bırakılır; şişeler iki elle (kapak + alt) taşınır; kapaklar alt yüzüyle masaya konmaz.',
        'Tüp ısıtılırken üstten aşağıya ısıtılır ve ağzı kimseye dönük tutulmaz; uçucularda (eter, benzen, CS₂) açık alev kullanılmaz; zehirli gaz/asitlerle çeker ocakta çalışılır.'
      ],
      modelAnswer: '1. Laboratuvar sıcaklığı 20°C civarında olmalı, acil duş ve göz yıkama istasyonu bulunmalıdır.\n2. Laboratuvarda tek başına çalışılmaz; uzun beyaz önlük, kapalı ayakkabı, gözlük kullanılır ve saçlar toplanır.\n3. Yeme-içme kesinlikle yasaktır.\n4. Pipetle sıvı çekilirken ağız kullanılmaz, puar kullanılır.\n5. Kimyasal şişeleri bir el kapakta diğer el altta olacak şekilde iki elle taşınır ve şişede 1/4 genişleme payı bırakılır; kapaklar alt yüzüyle tezgaha konmaz.\n6. Deney tüpü ısıtılırken üstten aşağıya doğru ısıtılır ve tüp ağzı kimseye yöneltilmez.\n7. Eter, benzen, CS₂ gibi uçucu maddelerle açık alev yanında çalışılmaz.\n8. Zehirli gaz ve dumanlı asitlerle çeker ocakta çalışılır.',
      tip: '20°C • puar • 1/4 pay • iki elle taşıma • çeker ocak • üstten aşağı ısıtma.'
    },
    {
      id: 't2-3', pdf: 't2', phase: 'vize', points: 10, tag: 'Lab T2 • Cam Türleri',
      q: 'Laboratuvar cam malzemelerinde kullanılan 3 cam türünü (bazik, asidik/borosilikat, nötr) erime/yumuşama sıcaklıkları ve dayanım özellikleri bakımından karşılaştırınız.',
      keyPoints: [
        '1. Bazik cam: ~580°C; ani ısı değişiminde çatlar, bazlara dayanıklıdır; genellikle volümetrik kaplarda kullanılır.',
        '2. Asidik (Borosilikat) cam (Pyrex / Duran 50): ~815°C; ısı şokuna ve asitlere çok dayanıklıdır, ancak kuvvetli bazlar ve sıcak fosforik asit etkir.',
        '3. Nötr cam: ~790°C; ısı şokuna dayanıklıdır.'
      ],
      modelAnswer: '1. Bazik cam (~580°C): Ani sıcaklık değişimlerinde çatlar ancak bazlara karşı dayanıklıdır; genellikle ısıtılmayan volümetrik kapların yapımında kullanılır.\n2. Asidik / Borosilikat cam (Pyrex, Duran 50 — ~815°C): Yüksek sıcaklığa ve termal şoka son derece dayanıklıdır; kuvvetli bazlar ve sıcak fosforik asit dışında kimyasallara dirençlidir.\n3. Nötr cam (~790°C): Isı şokuna dayanıklı ara sınıf laboratuvar camıdır.',
      tip: 'Sıcaklık sırası: Bazik 580°C < Nötr 790°C < Borosilikat (Pyrex) 815°C.'
    },
    {
      id: 't2-4', pdf: 't2', phase: 'vize', points: 10, tag: 'Lab T2 • Özel Lab Aletleri',
      q: 'Aşağıdaki laboratuvar aletlerinin görevlerini birer cümleyle yazınız: a) Rotavapor, b) Desikatör, c) Claisen balonu, d) Büret, e) Etüv.',
      keyPoints: [
        'a) Rotavapor: Düşük basınç altında su banyosunda döner hareketle çözücüyü homojen ve düşük sıcaklıkta uçurarak örneğin bozunmasını önler.',
        'b) Desikatör: Nem çekici madde yardımıyla numune ve malzemeleri nemden uzak kuru ortamda saklar ve soğutur.',
        'c) Claisen balonu: Vakum distilasyonunda (düşük basınçlı damıtmada) sıçramayı önlemek için kullanılan çift boyunlu özel balondur.',
        'd) Büret: Titrasyon işlemlerinde sıvı hacmini çok hassas damlatarak ölçmeye yarar.',
        'e) Etüv: Cam malzemelerin kurutulması ve kuru ısı sterilizasyonunda kullanılan sabit sıcaklıklı fırındır.'
      ],
      modelAnswer: 'a) Rotavapor: Vakum altında ve su banyosunda döndürerek çözücüyü düşük sıcaklıkta homojen biçimde uçurur, böylece örneğin ısıyla bozunmasını engeller.\nb) Desikatör: Nem hassasiyeti olan maddeleri kuru ortamda saklamak ve nem kapmadan soğutmak için kullanılır.\nc) Claisen balonu: Vakum distilasyonu için tasarlanmış özel damıtma balonudur.\nd) Büret: Titrasyonlarda hassas hacim ölçümü ve damlatma sağlar.\ne) Etüv: Malzemelerin kurutulması ve kuru ısı sterilizasyonunda kullanılır.',
      tip: 'Rotavapor = düşük basınçta bozmadan uçurma; Desikatör = nemden koruma; Claisen = vakum distilasyonu.'
    },
    {
      id: 't2-5', pdf: 't2', phase: 'vize', points: 10, tag: 'Lab T2 • Soğutucular & Bakım',
      q: 'Laboratuvarda kullanılan soğutucu türlerini sayınız. Mikroskop merceklerinin temizliği nasıl yapılmalıdır?',
      keyPoints: [
        'Soğutucu türleri: Liebig (düz) soğutucu, boğumlu (Allihn) soğutucu ve spiralli (Graham) soğutucu.',
        'Mikroskop mercekleri çizilmemesi için normal bez/kağıt havluyla değil, yalnızca özel ince mercek kağıdı ile silinmelidir.'
      ],
      modelAnswer: 'Damıtma ve geri soğutma işlemlerinde Liebig (düz), boğumlu ve spiralli olmak üzere 3 temel soğutucu türü kullanılır. Mikroskop objektif ve oküler mercekleri hassas kaplamalarının çizilmemesi için daima özel ince mercek temizleme kağıdı ile nazikçe silinmelidir.',
      tip: 'Liebig (düz) + Boğumlu + Spiralli; mercekler = ince mercek kağıdı.'
    },

    // ==================== LAB T3 (VİZE — 6 SORU) ====================
    {
      id: 't3-1', pdf: 't3', phase: 'vize', points: 10, tag: 'Lab T3 • Çözelti Hazırlama Kuralları',
      q: 'Laboratuvarda çözelti hazırlarken uyulması gereken temel kurallar nelerdir? Bir çözelti şişesi ne zaman etiketlenmeli ve etikette hangi bilgiler bulunmalıdır?',
      keyPoints: [
        'Standart Operasyon Prosedürü (SOP) takip edilir ve hesaplamalar/ölçümler çift kontrol edilir.',
        'Kullanılan kimyasal şişesinin etiketi almadan ÖNCE ve kullandıktan SONRA olmak üzere iki kez okunur.',
        'Şişe çözelti ile doldurulmadan ÖNCE etiketlenmelidir.',
        'Etikette: Çözeltinin adı (ve derişimi), hazırlayan kişinin ad-soyad baş harfleri ve hazırlama tarihi bulunmalıdır; ayrıca Çözelti Hazırlama Formu doldurulur.'
      ],
      modelAnswer: 'Çözelti hazırlarken SOP\'a uyulmalı, hesaplamalar çift kontrol edilmeli ve kimyasal şişesi hem kullanmadan önce hem kullandıktan sonra iki kez okunmalıdır. Saklama şişesi çözelti içine doldurulmadan önce etiketlenmelidir. Etikette çözeltinin adı/derişimi, hazırlayanın baş harfleri ve hazırlama tarihi yer almalı; işlem sonunda Çözelti Hazırlama Formu eksiksiz doldurulmalıdır.',
      tip: '"Doldurmadan ÖNCE etiketle", "şişeyi 2 kez oku" ve etiketteki 3 bilgi (ad, baş harfler, tarih).'
    },
    {
      id: 't3-2', pdf: 't3', phase: 'vize', points: 10, tag: 'Lab T3 • Molarite Hesaplama',
      q: '[Hesaplama] Yüzde konsantrasyon çeşitlerini (w/v, v/v, w/w) tanımlayınız. 0,5 M derişimli 500 mL NaCl (MA = 58,5 g/mol) çözeltisi hazırlamak için kaç gram NaCl tartılmalıdır?',
      keyPoints: [
        'w/v: 100 mL çözeltideki çözünen gramı; v/v: 100 mL çözeltideki çözünen mL\'si; w/w: 100 g çözeltideki çözünen gramı.',
        'Formül: Kütle (g) = M × V (L) × MA (g/mol).',
        'V = 500 mL = 0,5 L.',
        'Kütle = 0,5 × 0,5 × 58,5 = 14,625 g NaCl.'
      ],
      modelAnswer: 'Yüzde konsantrasyonlar: w/v (100 mL çözeltideki g çözünen), v/v (100 mL çözeltideki mL çözünen), w/w (100 g çözeltideki g çözünen).\nHesaplama:\nKütle (g) = M × V (L) × MA\nV = 500 mL = 0,5 L\nKütle = 0,5 mol/L × 0,5 L × 58,5 g/mol = 14,625 g NaCl tartılır, bir miktar saf suda çözülüp son hacim 500 mL\'ye tamamlanır.',
      tip: 'Hacmi mutlaka LİTREYE (mL / 1000) çevirmeyi unutma!'
    },
    {
      id: 't3-3', pdf: 't3', phase: 'vize', points: 15, tag: 'Lab T3 • Dilüsyon & Seri Seyreltme',
      q: '[Hesaplama] 1/10 seyreltme ile 1:10 seyreltme arasındaki fark nedir? 10X stok TAE tamponundan 500 mL 1X çalışma tamponu nasıl hazırlanır? Seri seyreltme hangi durumlarda tercih edilir?',
      keyPoints: [
        '1/10 seyreltme: 1 birim stok + 9 birim çözücü = toplam 10 birimdir.',
        '1:10 seyreltme (oran): 1 birim stok + 10 birim çözücü = toplam 11 birimdir!',
        'C₁V₁ = C₂V₂ → 10 × V₁ = 1 × 500 → V₁ = 50 mL 10X TAE stok alınır, üzerine 450 mL saf su eklenerek toplam 500 mL\'ye tamamlanır.',
        'Seri seyreltme: Tek adımda çok küçük bir hacim (örneğin 0,5 µL) hassas ölçülemediğinde veya sabit seyreltme faktörlü bir dizi çözelti gerektiğinde tercih edilir; Seyreltme faktörü = (V₁ + V₂) / V₁.'
      ],
      modelAnswer: '1/10 seyreltmede 1 hacim stok + 9 hacim çözücü ile toplam 10 hacim elde edilirken; 1:10 oranında 1 hacim stok + 10 hacim çözücü karıştırılarak toplam 11 hacim elde edilir.\n10X TAE hesabı:\nC₁·V₁ = C₂·V₂ → 10 · V₁ = 1 · 500 → V₁ = 50 mL.\n50 mL 10X TAE stok tamponu alınır ve 450 mL saf su eklenerek toplam hacim 500 mL\'ye tamamlanır.\nSeri seyreltme, gereken stok hacmi pipetlenemeyecek kadar küçük olduğunda (örn. 0,5 µL) veya standart eğri/mikrobiyoloji için sabit faktörlü seyreltme dizisi gerektiğinde kullanılır.',
      tip: '1/10 = toplam 10; 1:10 = 1+10 = toplam 11! Ve 500 mL için 50 mL stok + 450 mL su.'
    },
    {
      id: 't3-4', pdf: 't3', phase: 'vize', points: 10, tag: 'Lab T3 • pH Ölçümü & Elektrot Bakımı',
      q: 'pH kavramını tanımlayınız ve 2 ölçüm yöntemini karşılaştırınız. pH metre nasıl kalibre edilir ve elektrot koruma kabına neden distile su konulmaz?',
      keyPoints: [
        'pH = −log[H⁺] olup çözeltinin asitlik/bazlık derecesini gösterir.',
        '2 yöntem: 1) Elektrometrik yöntem (pH metre — en hassas ölçüm), 2) Kalorimetrik yöntem (sıvı veya kağıt indikatörler — renk değişimi/dönüm noktası).',
        'Kalibrasyon: pH 7 ve ölçülecek aralığa göre pH 4 veya pH 10 standart tampon çözeltileriyle yapılır.',
        'Elektrot kesinlikle kurumamalıdır; koruma kabına yosun tutmasına neden olacağı için distile su KONULMAZ, yerine musluk suyu veya uygun hafif asidik/elektrot koruma çözeltisi konur.'
      ],
      modelAnswer: 'pH, hidrojen iyonu derişiminin eksi logaritmasıdır (pH = −log[H⁺]). İki yolla ölçülür: en hassas sonucu veren elektrometrik yöntem (pH metre) ve sıvı/kağıt indikatörlerin dönüm noktasındaki renk değişimine dayanan kalorimetrik yöntem. pH metre ölçüm öncesi pH 7 ve pH 4/10 tampon çözeltileriyle kalibre edilir. pH metre elektrotu asla kuru bırakılmamalıdır; koruma kabına ise yosun oluşumuna yol açtığı için distile su konulmaz, musluk suyu veya hafif asidik koruma çözeltisi konulur.',
      tip: 'Distile su konulmaz (yosun tutar!) + pH 7 ve 4/10 kalibrasyonu.'
    },
    {
      id: 't3-5', pdf: 't3', phase: 'vize', points: 10, tag: 'Lab T3 • Tamponlar & Kan pH',
      q: 'Tampon çözelti nedir, kimyasal yapısı nasıldır ve saf suyun tampon kapasitesi var mıdır? İnsan kanının normal pH aralığını, başlıca kan tamponlarını, asidozis ve alkalozis kavramlarını açıklayınız.',
      keyPoints: [
        'Tampon çözelti: Az miktarda asit veya baz eklendiğinde pH değişimine direnen çözeltidir (zayıf asit + eşlenik baz veya zayıf baz + eşlenik asit).',
        'Saf suyun tampon kapasitesi YOKTUR.',
        'İnsan kan pH\'ı: 7,35–7,45 (ortalama 7,4); başlıca tamponlar bikarbonat (HCO₃⁻), fosfat (HPO₄²⁻) ve plazma proteinleridir.',
        'Kan pH\'ının 7,35 altına düşmesi asidozis, 7,45 üstüne çıkması alkalozis (örneğin hiperventilasyon / yüksek dağ) olarak adlandırılır. Enzimler genellikle pH 6–8 aralığında maksimum etkinlik gösterir.'
      ],
      modelAnswer: 'Tampon çözelti, içine az miktarda asit veya baz ilave edildiğinde pH değişimine direnç gösteren çözeltidir; bir zayıf asit ile eşlenik bazından (veya zayıf baz + eşlenik asidinden) oluşur. Saf suyun tampon kapasitesi yoktur. İnsan kanının normal pH aralığı 7,35–7,45 (7,4) olup HCO₃⁻, HPO₄²⁻ ve plazma proteinleri tarafından tamponlanır. Kan pH\'ının düşmesi asidozis, yükselmesi (örn. yüksek irtifada hiperventilasyon) alkalozis olarak tanımlanır. Enzimlerin çoğu pH 6–8 aralığında en yüksek aktiviteyi gösterir.',
      tip: 'Kan pH 7,35–7,45 • 3 tampon (HCO₃⁻, HPO₄²⁻, plazma proteinleri) • Saf suyun tampon kapasitesi YOK.'
    },
    {
      id: 't3-6', pdf: 't3', phase: 'vize', points: 10, tag: 'Lab T3 • Organik Asitler & TAE',
      q: 'Organik asitleri inorganik asitlerden ayıran fonksiyonel grup nedir (3 örnek veriniz)? Laboratuvarda sık kullanılan 10X TAE stok tamponunun bileşenleri nelerdir?',
      keyPoints: [
        'Organik asitler yapılarında karboksil (−COOH) grubu taşırlar.',
        'Örnekler: Asetik asit, formik asit, oksalik asit.',
        '10X TAE stok tamponunun bileşenleri: Tris asetat, Sodyum asetat ve EDTA.'
      ],
      modelAnswer: 'Organik asitler yapılarında −COOH (karboksil) fonksiyonel grubu içerirler; başlıca örnekleri asetik asit, formik asit ve oksalik asittir. Moleküler biyoloji laboratuvarlarında sıkça hazırlanan 10X TAE stok tamponu ise Tris asetat, Sodyum asetat ve EDTA bileşenlerinden oluşur.',
      tip: '−COOH (asetik, formik, oksalik) ve 10X TAE = Tris asetat + Sodyum asetat + EDTA.'
    },

    // ==================== LAB T4 (VİZE — 6 SORU) ====================
    {
      id: 't4-1', pdf: 't4', phase: 'vize', points: 10, tag: 'Lab T4 • Sterilizasyon Temeli',
      q: 'Sterilizasyon nedir? Başlıca 3 ana sterilizasyon grubunu yazarak ısı ile sterilizasyonun etki mekanizmasını ve avantajlarını belirtiniz.',
      keyPoints: [
        'Sterilizasyon: Bir ortam veya malzemedeki virüsler dahil tüm mikroorganizmaların (sporlar dahil) tamamen öldürülmesi veya ortamdan uzaklaştırılmasıdır.',
        '3 ana grup: 1) Isı ile sterilizasyon, 2) UV ve İyonize radyasyon ile sterilizasyon, 3) Filtre (süzme) ile sterilizasyon.',
        'Isının etki mekanizması: Mikroorganizma proteinlerini denatüre ederek öldürür.',
        'Isı yönteminin avantajları: Basit, ucuz, hızlı olması ve geride toksik kimyasal artık bırakmaması.'
      ],
      modelAnswer: 'Sterilizasyon, virüsler ve sporlar dahil bütün mikroorganizmaların öldürülmesi veya ortamdan tamamen uzaklaştırılması işlemidir. Başlıca 3 ana grupta toplanır: 1. Isı ile sterilizasyon, 2. UV ve İyonize radyasyon, 3. Filtre ile sterilizasyon. Isı ile sterilizasyon, mikroorganizmaların proteinlerini denatüre ederek etki gösterir; basit, ucuz ve hızlı olması ile toksik kalıntı bırakmaması en önemli avantajlarıdır.',
      tip: '"Virüsler dahil tüm mikroorganizmalar" + "protein denatürasyonu" + "toksik artık yok".'
    },
    {
      id: 't4-2', pdf: 't4', phase: 'vize', points: 15, tag: 'Lab T4 • Kuru Isı (Pastör & UHT)',
      q: 'Kuru ısı ile sterilizasyon yöntemlerini açıklayınız. Pastör fırınının standart sıcaklık–süre kombinasyonlarını, hangi malzemeler için kullanıldığını ve UHT işlemini yazınız.',
      keyPoints: [
        'Kuru ısı yöntemleri: a) Alevden geçirme/yakma (öze, iğne, pens, tüp ağzı), b) Pastör fırını (kuru sıcak hava), c) UHT.',
        'Pastör fırını sıcaklık-süreleri: 170°C\'de 1 saat, 160°C\'de 2 saat, 150°C\'de 2,5 saat.',
        'Pastör fırını kullanım alanı: Cam ve metal malzemeler ile otoklavda sterilize edilemeyen yağ, parafin, vazelin ve toz maddeler.',
        'UHT (Ultra High Temperature): Özellikle sütte uygulanır; 145°C\'de 4 saniye tutulup hemen 22°C\'ye soğutulur.'
      ],
      modelAnswer: 'Kuru ısı sterilizasyonu 3 şekilde uygulanır:\n1. Alevden geçirme/yakma: Öze, ekim iğnesi, pens ve tüp ağızlarının alevde yakılarak sterilize edilmesidir.\n2. Pastör fırını: Kuru sıcak hava ile çalışır; standart koşulları 170°C\'de 1 saat, 160°C\'de 2 saat veya 150°C\'de 2,5 saattir. Cam/metal eşyalar ile otoklavda buhar geçirmediği için sterilize edilemeyen yağ, parafin, vazelin ve toz maddelerde kullanılır.\n3. UHT: Genellikle süt ürünlerinde 145°C\'de 4 saniye ısıtılıp hızla 22°C\'ye soğutma işlemidir.',
      tip: 'Pastör sayıları: 170/1s — 160/2s — 150/2,5s. UHT: 145°C 4 sn → 22°C!'
    },
    {
      id: 't4-3', pdf: 't4', phase: 'vize', points: 15, tag: 'Lab T4 • Yaş Isı & Tindalizasyon',
      q: 'Yaş ısı ile sterilizasyon yöntemlerini (kaynatma, tindalizasyon, Koch kazanı, otoklav) kısaca açıklayarak tindalizasyonun ne zaman ve nasıl uygulandığını belirtiniz.',
      keyPoints: [
        'Sıcak su ile: a) Kaynatma (100°C\'de 30 dk — sporlara karşı güvenilirliği tartışmalıdır), b) Tindalizasyon.',
        'Tindalizasyon (fraksiyonlu ısı): Yüksek ısıda bozulan sıvı besiyeri, serum ve aşılar için Ben Mari\'de 3 gün üst üste uygulanır (60°C\'de 1 saat veya 80–100°C\'de 30 dk).',
        'Su buharı ile: a) Basınçsız buhar (Koch / Arnold kazanı), b) Basınçlı buhar (Otoklav).'
      ],
      modelAnswer: 'Yaş ısı sterilizasyonu sıcak su ve su buharı olarak ikiye ayrılır:\n• Kaynatma: 100°C\'de 30 dakika uygulanır ancak dirençli sporlar nedeniyle güvenilirliği tartışmalıdır.\n• Tindalizasyon (fraksiyonlu ısı): Otoklav sıcaklığında bozulabilen sıvı besiyeri, serum ve aşılarda kullanılır. Ben Mari (su banyosu) içinde 3 gün üst üste 60°C\'de 1 saat (veya 80–100°C\'de 30 dk) ısıtılır; arada oda/inkübasyon sıcaklığında sporların vejetatif hale geçip ertesi gün ölmesi sağlanır.\n• Basınçsız buhar: Koch veya Arnold kazanında uygulanır.\n• Basınçlı buhar: Otoklav cihazında basınç altında 100°C üzeri buharla yapılır.',
      tip: 'Tindalizasyon = Ben Mari + 3 gün üst üste (60°C 1s veya 80-100°C 30dk) + serum/aşı/ısıya hassas besiyeri.'
    },
    {
      id: 't4-4', pdf: 't4', phase: 'vize', points: 10, tag: 'Lab T4 • Otoklav vs Pastör Fırını',
      q: 'Otoklavın çalışma prensibi nedir? Otoklav ile Pastör fırınını sterilizasyon mekanizması ve kullanım alanları bakımından karşılaştırınız.',
      keyPoints: [
        'Otoklav, kapalı haznede basınçlı su buharı oluşturarak 100°C\'nin üzerindeki sıcaklıklara çıkar; laboratuvarda en yaygın ve en güvenilir sterilizasyon yöntemidir.',
        'Otoklav kullanım alanı: Isıya dayanıklı sıvı/katı besiyerleri, cam malzemeler ve cerrahi aletler.',
        'Pastör fırını kuru sıcak hava kullanır (daha yüksek sıcaklık ve daha uzun süre gerekir); yağ, parafin, vazelin ve tozlar gibi buharın nüfuz edemediği/bozduğu maddeler için kullanılır.'
      ],
      modelAnswer: 'Otoklav, basınç altında 100°C\'nin üzerine çıkarılmış doymuş su buharı ile çalışan, laboratuvardaki en yaygın ve güvenilir sterilizasyon cihazıdır; ısıya dayanıklı besiyerleri, cam kaplar ve cerrahi aletler için kullanılır. Pastör fırını ise kuru sıcak hava ile daha yüksek sıcaklıkta (150–170°C) ve daha uzun sürede sterilizasyon yapar; otoklav buharının ulaşamadığı veya bozduğu yağ, parafin, vazelin ve toz maddeler ile kuru cam/metal malzemeler için tercih edilir.',
      tip: 'Otoklav = basınçlı buhar (en güvenilir, besiyeri/cerrahi alet); Pastör = kuru hava (yağ/parafin/vazelin/toz).'
    },
    {
      id: 't4-5', pdf: 't4', phase: 'vize', points: 10, tag: 'Lab T4 • UV & İyonize Radyasyon',
      q: 'UV ışınları (dalga boyu aralığı) ve iyonize radyasyonun mikroorganizmalar üzerindeki etki mekanizmasını açıklayınız. Canlı gruplarının iyonize radyasyona direnç sırasını yazınız.',
      keyPoints: [
        'UV (220–300 nm): Hücre DNA\'sı tarafından absorbe edilir; mutasyona ve mikroorganizmanın ölümüne yol açar. Laminer kabin yüzeyleri ve oda havası dezenfeksiyonunda kullanılır.',
        'İyonize radyasyon: Ortamda yüksek reaktif OH ve H radikalleri oluşturarak hücre yapısını tahrip eder.',
        'İyonize radyasyona direnç sırası (düşükten yükseğe): İnsan (~10 Gy) < Fungus (500 Gy) < Bakteri (200–3300 Gy) < Virüs (4500–15000 Gy — en dirençli).'
      ],
      modelAnswer: 'UV ışınları (220–300 nm) mikroorganizmaların DNA\'sı tarafından soğurularak mutasyona ve ölüme neden olur; genellikle laminer akışlı kabin yüzeylerinin ve oda havasının dezenfeksiyonunda kullanılır. İyonize radyasyon ise su moleküllerinden OH ve H serbest radikalleri oluşturarak hücreleri öldürür. İyonize radyasyona direnç sırası: İnsan (~10 Gy) < Fungus (500 Gy) < Bakteri (200–3300 Gy) < Virüs (4500–15000 Gy) şeklindedir; en dirençli grup virüslerdir.',
      tip: 'UV = 220–300 nm (DNA absorbe eder); İyonize = OH/H radikalleri; En dirençli = VİRÜS (4500–15000 Gy).'
    },
    {
      id: 't4-6', pdf: 't4', phase: 'vize', points: 10, tag: 'Lab T4 • Filtre Sterilizasyonu',
      q: 'Filtre ile sterilizasyon hangi maddeler için kullanılır, standart por çapı nedir ve kullanılan 3 filtre çeşidini kullanım alanlarıyla yazınız.',
      keyPoints: [
        'Kullanım amacı: Isı ile bozulan sıvı çözeltiler (vitamin, antibiyotik, enzim, serum vb.) ve havanın sterilizasyonu.',
        'Standart membran por çapı: 0,22 – 0,45 µm (genellikle nitroselüloz membran).',
        '3 filtre çeşidi: 1) Derin filtreler (HEPA — laminer kabin havası), 2) Membran filtreler (sıvı sterilizasyonunda en yaygın — 0,22–0,45 µm), 3) Nükleopor filtreler (10 µm polikarbonat — SEM örnek izolasyonu).'
      ],
      modelAnswer: 'Filtre ile sterilizasyon, ısıya duyarlı olduğu için otoklavlanamayan sıvıların (vitamin, serum vb.) ve havanın mikroorganizmalardan mekanik olarak süzülerek arındırılmasıdır; sıvılarda genellikle 0,22–0,45 µm por çaplı nitroselüloz membranlar kullanılır.\n3 filtre çeşidi:\n1. Derin filtreler (HEPA): Laminer kabin ve ortam havasının sterilizasyonunda kullanılır.\n2. Membran filtreler: Sıvı sterilizasyonunda en yaygın kullanılan filtrelerdir.\n3. Nükleopor filtreler: Yaklaşık 10 µm polikarbonat yapıda olup taramalı elektron mikroskobu (SEM) için örnek izolasyonunda kullanılır.',
      tip: '0,22–0,45 µm + 3 tür: Derin (HEPA/hava), Membran (sıvı), Nükleopor (10 µm / SEM).'
    }
  ],

  CARDS: [
    // FINAL AĞIRLIKLI KARTLAR (34 kart)
    { pdf: 't5', phase: 'final', q: 'H–O–H bağ açısı kaç derecedir ve suya ne kazandırır?', a: 'Yaklaşık 105° → Oksijen (−), hidrojen ağırlık merkezi (+) yüklenir → Dipolar (iki kutuplu) yapı.' },
    { pdf: 't5', phase: 'final', q: 'NaCl suda neden hızla çözünür (hidrotasyon)?', a: 'Na⁺ ve Cl⁻ arasındaki iyonik çekim suyun çekiminin 1/80\'i kadar kalır; su molekülleri katyonları (−), anyonları (+) tarafıyla sarar.' },
    { pdf: 't5', phase: 'final', q: 'Cıva dışında dünyada sıvı halde bulunan tek anorganik madde nedir?', a: 'SU (H₂O). Petrol ve katran organik maddelerdir.' },
    { pdf: 't5', phase: 'final', q: 'Adezyon nedir?', a: 'Bir sıvının veya katının başka bir maddenin yüzeyine yapışması (adsorb su).' },
    { pdf: 't5', phase: 'final', q: 'Saf su (dH₂O) vs şebeke suyu elektrik iletkenliği?', a: 'Saf suda çözünmüş mineral/iyon yoktur → iletkenliği ZAYIF. Şebeke suyu elektriği iletir.' },
    { pdf: 't5', phase: 'final', q: 'Ultra distile su nerede kullanılır ve ne zaman kullanılmalıdır?', a: 'Enzim, makromineral, iz element, HPLC, hücre kültürü, moleküler analiz. Üretildikten sonra HEMEN kullanılmalı!' },
    { pdf: 't5', phase: 'final', q: 'Saf su cihazı nasıl çalışır? Filtreleme cihazından farkı nedir?', a: 'Kaynatır → buharlaştırır → yoğunlaştırıp damıtır (sadece H₂O). Filtreleme cihazı mineralli içme suyu üretir; birbirinin yerine kullanılmaz.' },

    { pdf: 't6', phase: 'final', q: 'Kimyasal analizler prensibine göre hangi 3 gruba ayrılır?', a: '1) Gravimetrik (tartım), 2) Volumetrik (hacim), 3) Enstrümantal (aletli).' },
    { pdf: 't6', phase: 'final', q: 'Dekantasyon (aktarma) nedir?', a: 'Çökelek dibe çöktükten sonra üstte kalan duru sıvının çökeleği bulandırmadan dikkatlice başka kaba aktarılması.' },
    { pdf: 't6', phase: 'final', q: 'Kolloidal tanecik boyutu ve dializ zarı por çapı nedir?', a: 'Kolloid: 1–100 nm. Dializ yarı geçirgen zar por çapı: 1–5 nm (selofan, hayvan derisi, parşömen).' },
    { pdf: 't6', phase: 'final', q: 'Vakum altında hızlı süzme hangi iki araçla yapılır?', a: 'Delikli porselen Buchner hunisi + yan kollu Nuçe erleni.' },
    { pdf: 't6', phase: 'final', q: '5 santrifüj çeşidi nelerdir? (Ma-K-Va-S-Mi)', a: '1) Masaüstü, 2) Klinik, 3) Vakum, 4) Soğutmalı, 5) Mikro (en çok tercih edilen).' },
    { pdf: 't6', phase: 'final', q: 'RCF (Rölatif Santrifüj Kuvveti) nedir, birimi nedir?', a: 'İki fazı ayırmak için gereken merkezkaç gücü; yerçekiminin katı (×g: 3000×g, 5000×g, 10000×g).' },
    { pdf: 't6', phase: 'final', q: 'Santrifüjde tek tüp varsa ne yapılır?', a: 'Tam karşısına aynı seviyede ve eşit ağırlıkta su dolu denge tüpü konur; yoksa titreşim → tüp kırılır, cihaz bozulur.' },
    { pdf: 't6', phase: 'final', q: 'Santrifüj sonrası üst fazın adı nedir ve kaç derece eğimle aktarılır?', a: 'Süpernatant — tüp sarsılmadan 45° eğimle tutularak yavaşça aktarılır.' },

    { pdf: 't7', phase: 'final', q: 'Spektrofotometrenin 5 ana bölümü sırasıyla nedir?', a: '1) Işın kaynağı → 2) Monokromatör → 3) Küvet → 4) Fototüpler (detektör) → 5) Fotometre / Yazıcı.' },
    { pdf: 't7', phase: 'final', q: 'Görünür (VIS) ve UV bölgede hangi lambalar kullanılır?', a: 'Görünür bölge: Tungsten lamba. UV bölge: Döteryum (bazen H) lambası.' },
    { pdf: 't7', phase: 'final', q: 'Spektrofotometre stabilitesini etkileyen 4 faktör?', a: '1) Ani sıcaklık değişimi, 2) Lab kontaminantları (asit/organik buhar), 3) Elektrik-voltaj değişimi, 4) Temizlik şartları.' },
    { pdf: 't7', phase: 'final', q: 'Karbonhidrat, Aminoasit ve Protein spektrofotometrik tayin metotları?', a: 'Karbonhidrat: Fenol-sülfürik asit | Aminoasit: Ninhidrin | Protein: UV, Biüret, Lowry, Bradford, S-H/S-S.' },
    { pdf: 't7', phase: 'final', q: 'Mikrobiyolojik analizde spektrofotometrenin temel avantajı ve dezavantajı?', a: 'Türbidite (bulanıklık) ölçer; her mikroorganizma için ayrı standart kurve gerekir. Avantaj: hızlı, örneği tahrip etmez. Dezavantaj: hassasiyeti düşüktür.' },

    { pdf: 'spek', phase: 'final', q: 'DNA, Bradford proteini ve Klorofil ölçüm dalga boyları?', a: 'DNA: 260 nm | Bradford (standart BSA): 595 nm | Klorofil: 700 nm.' },
    { pdf: 'spek', phase: 'final', q: 'Beer-Lambert formülü nedir? Yüksek derişimde grafik neden sabitlenir?', a: 'A = log(I₀ / I₁). Yüksek derişimde ışık geçecek aralıklar moleküllerle dolar ve neredeyse tüm ışık absorblanır.' },
    { pdf: 'spek', phase: 'final', q: 'Referans (Blank) çözeltide ne yoktur? Neden saf su kullanılmaz?', a: 'İncelenecek hedef madde YOKTUR (su + indikatör + tampon vardır). Saf suyla fark çok açılır ve hassasiyet düşer.' },
    { pdf: 'spek', phase: 'final', q: '200 nm altında neden vakumlu UV cihazı kullanılır?', a: '200 nm altında havadaki N₂ ve O₂ gazları UV ışığını absorbe edip ölçümü bozar.' },
    { pdf: 'spek', phase: 'final', q: 'Monokromatörün 3 ana kısmı ve optik ağ formülü?', a: 'Giriş-çıkış aralıkları, mercek sistemi, dispersiyon (prizma/optik ağ). Formül: λ = d(sin α + sin β) / n.' },
    { pdf: 'spek', phase: 'final', q: 'Işıma kaynağının sahip olması gereken 3 şart?', a: '1) Enerjisi büyük olmalı, 2) Sürekli spektrum vermeli, 3) Enerjisi sabit kalmalı.' },

    { pdf: 'krom', phase: 'final', q: 'Kromatografiyi ilk kez kim, ne zaman uyguladı?', a: 'Rus botanikçi Mikhail Tsvett (1903) — bitki pigmentlerini adsorpsiyon kromatografisiyle ayırdı.' },
    { pdf: 'krom', phase: 'final', q: 'Klorofil A, Klorofil B, Karoten ve Feofitin A renkleri?', a: 'Klorofil A: mavi-yeşil | Klorofil B: zeytin yeşili | Karoten: sarı-turuncu | Feofitin A: gri (klorofilden Mg ayrılınca).' },
    { pdf: 'krom', phase: 'final', q: 'TLC\'de polar silika jel üzerinde hangi maddeler daha hızlı gider?', a: 'Daha APOLAR maddeler polar silika jele az tutunur → DAHA HIZLI gider (yüksek Rf). Polar maddeler yavaş gider.' },
    { pdf: 'krom', phase: 'final', q: 'TLC\'de renksiz maddeler nasıl görüntülenir?', a: 'UV (254 nm) | Lipidler: Rhodamin veya iyot buharı | Aminoasitler: Ninhidrin spreyi.' },
    { pdf: 'krom', phase: 'final', q: 'Rf formülü nedir ve Rf\'yi etkileyen 2 faktör nelerdir?', a: 'Rf = (Leke mesafesi) / (Çözücü mesafesi). Etkileyenler: Sıcaklık ve mobil faz bileşimi.' },
    { pdf: 'krom', phase: 'final', q: 'Kolon kromatografisinde pigment mobil fazı nedir ve ilk kim çıkar?', a: 'Hekzan : Aseton (70 : 30). En apolar olan KAROTEN kolonu ilk terk eder.' },
    { pdf: 'krom', phase: 'final', q: 'GC dedektörleri: FID, TCD, ECD, MS ne işe yarar?', a: 'FID: Organik miktar ("Ne kadar?") | TCD: Genel | ECD: Halojenli bileşikler | MS: Tanımlama/yapı ("Bu madde ne?").' },
    { pdf: 'krom', phase: 'final', q: 'HPLC vs LC-MS temel farkı nedir?', a: 'HPLC: daha ucuz, rutin miktar tayini. LC-MS: LC ayırır + MS m/z ile iyonlaştırır → eser düzey (mikotoksin, pestisit) ve kesin tanımlama.' },

    // VİZE KARTLARI (14 kart)
    { pdf: 't1', phase: 'vize', q: 'Biyoteknolojinin 3 ana katkı alanı nedir?', a: '1) Dünyayı iyileştirmek (sağlık/aşı), 2) Yakıt sağlamak (biyokatalizör/biyoyakıt), 3) Beslemek (dirençli/yüksek verimli gıda).' },
    { pdf: 't1', phase: 'vize', q: 'Laboratuvar kazalarının büyük bölümü neden kaynaklanır?', a: 'Teknik arızalardan değil, büyük oranda İNSAN HATALARINDAN kaynaklanır.' },
    { pdf: 't2', phase: 'vize', q: 'Asit seyreltme ve cıva dökülmesi kuralı?', a: 'Daima SUYUN ÜZERİNE yavaşça asit eklenir. Cıva dökülürse TOZ KÜKÜRT serpilir (lavaboya/çöpe atılmaz).' },
    { pdf: 't2', phase: 'vize', q: '3 laboratuvar camı ve yumuşama sıcaklıkları?', a: 'Bazik cam: 580°C | Nötr cam: 790°C | Asidik / Borosilikat (Pyrex/Duran 50): 815°C.' },
    { pdf: 't2', phase: 'vize', q: 'Rotavapor, Desikatör ve Claisen balonu ne işe yarar?', a: 'Rotavapor: Vakumda bozmadan uçurma | Desikatör: Nemden uzak saklama | Claisen: Vakum distilasyonu.' },
    { pdf: 't2', phase: 'vize', q: 'Laboratuvar standart sıcaklığı ve şişe genişleme payı?', a: 'Sabit 20°C • Şişelerde 1/4 genişleme payı bırakılır; pipetle puar kullanılır.' },
    { pdf: 't3', phase: 'vize', q: '1/10 seyreltme ile 1:10 seyreltme farkı nedir?', a: '1/10 = 1 stok + 9 çözücü (toplam 10). 1:10 = 1 stok + 10 çözücü (toplam 11).' },
    { pdf: 't3', phase: 'vize', q: 'Molarite kütle formülü ve dilüsyon formülü?', a: 'Kütle (g) = M × V(L) × MA | Dilüsyon: C₁V₁ = C₂V₂ | Seyreltme faktörü = (V₁+V₂)/V₁.' },
    { pdf: 't3', phase: 'vize', q: 'pH metre elektrot koruma kabına neden distile su konulmaz?', a: 'Yosun tutmasına neden olur! Musluk suyu veya hafif asidik koruma çözeltisi konur; elektrot kurumamalıdır.' },
    { pdf: 't3', phase: 'vize', q: 'Kan pH aralığı, tamponları ve asidozis/alkalozis?', a: '7,35–7,45 (7,4) • HCO₃⁻, HPO₄²⁻, plazma proteinleri • Düşerse asidozis, yükselirse alkalozis. Saf su tamponlama YAPMAZ.' },
    { pdf: 't4', phase: 'vize', q: 'Pastör fırını standart sıcaklık-süreleri ve UHT?', a: 'Pastör: 170°C 1 saat | 160°C 2 saat | 150°C 2,5 saat. UHT: 145°C 4 sn → hızla 22°C.' },
    { pdf: 't4', phase: 'vize', q: 'Tindalizasyon (fraksiyonlu ısı) nasıl ve nerede uygulanır?', a: 'Isıya hassas sıvı besiyeri, serum, aşı → Ben Mari\'de 3 gün üst üste (60°C 1 saat veya 80–100°C 30 dk).' },
    { pdf: 't4', phase: 'vize', q: 'UV dalga boyu ve iyonize radyasyona en dirençli canlı grubu?', a: 'UV: 220–300 nm (DNA absorbe eder). İyonize direnç: İnsan < Fungus < Bakteri < VİRÜS (4500–15000 Gy).' },
    { pdf: 't4', phase: 'vize', q: 'Filtre sterilizasyonu por çapı ve 3 filtre çeşidi?', a: '0,22–0,45 µm nitroselüloz membran. 3 çeşit: Derin (HEPA/hava), Membran (sıvı), Nükleopor (10 µm, SEM).' }
  ],

  SUMMARIES: [
    // ==================== 5 VİZE SONRASI (FİNAL AĞIRLIKLI) PDF ÖZETİ ====================
    {
      pdf: 't5',
      phase: 'final',
      badge: '🔥 Vize Sonrası • Final Ağırlıklı',
      title: 'Lab T5 — Suyun Özellikleri ve Saf Su',
      lead: 'Su molekülünün dipolar yapısı, hidrotasyon mekanizması, saf su / ultra distile su kavramları ve distile cihazı ile filtreleme cihazı karşılaştırması.',
      formulas: ['H–O–H Açısı ≈ 105°', 'NaCl İyonik Çekim = 1/80', 'dH₂O → Zayıf İletkenlik'],
      sections: [
        {
          heading: '1. Su Molekülünün Yapısı ve Dipolarite',
          bullets: [
            '2 hidrojen ve 1 oksijen atomunun kovalent bağla birleşmesinden oluşur (H₂O). Katı, sıvı ve gaz hallerinde kimyasal formül aynıdır; yalnızca atom/molekül sıralanışı değişir.',
            'H–O–H açısı ~105° olduğu için oksijen tarafı negatif (−), hidrojen ağırlık merkezi pozitif (+) yüklenir → dipolar (iki kutuplu) yapı.',
            'Yüksek dipol momenti ve yüksek dielektrik sabitesi sayesinde iyonik bileşikler için evrensel/mükemmel çözücüdür.'
          ]
        },
        {
          heading: '2. Hidrotasyon ve Fiziksel Özellikler',
          bullets: [
            'Hidrotasyon: Su molekülleri negatif (−) ucuyla katyonları, pozitif (+) ucuyla anyonları sararak kristal örgüden ayırır. NaCl\'de iyonlar arası çekim suyunkinin 1/80\'i kadar kaldığından Na⁺ ve Cl⁻ hemen ayrılır.',
            'Geniş sıcaklık aralığında sıvı haldedir; cıva dışında dünyada sıvı halde bulunan tek anorganik maddedir (petrol ve katran organiktir).',
            'Sıcaklık düştükçe yoğunluğu artar (gemiler denizde tatlı sudan, kışın yazdan daha yüksekte yüzer). Adezyon: Sıvı/katının başka madde yüzeyine yapışması (adsorb su).'
          ]
        },
        {
          heading: '3. Saf Su (dH₂O), Ultra Distile Su ve Cihazlar',
          bullets: [
            'Saf Su (Distile Su / dH₂O): İçinde su dışında çözünmüş katı madde/mineral bulunmayan damıtık sudur. Elektrik iletkenliği zayıftır (şebeke suyu mineralli olduğu için elektriği iletir).',
            'Ultra Distile Su: En yüksek doğruluk gerektiren testlerde (enzim, makromineral, iz element, HPLC, hücre kültürü, moleküler analizler, biyokimya labları) kullanılır ve üretildikten sonra HEMEN kullanılmalıdır.',
            'Saf Su Cihazı vs Filtreleme Cihazı: Distile cihazı suyu kaynatır, buharlaştırır, yoğunlaştırıp damıtarak sadece H₂O üretir (yüksek tüketimde hızlı ve ekonomik). Filtreleme cihazı mineralli içme suyu üretir. Saf su içmek fayda sağlamaz; içme suyu da deneylerde kullanılmaz. Saf su kalitesi sık sık kontrol edilmelidir.'
          ]
        }
      ],
      examHits: [
        'Suyun dipolar yapısını (105°) ve NaCl üzerinden hidrotasyonu (1/80) açıklayınız.',
        'Ultra distile su nerelerde kullanılır ve neden hemen kullanılmalıdır?',
        'Saf su (distile) cihazı ile su filtreleme cihazı arasındaki farkları yazınız.'
      ]
    },
    {
      pdf: 't6',
      phase: 'final',
      badge: '🔥 Vize Sonrası • Final Ağırlıklı',
      title: 'Lab T6 — Kimyasal Analizler, Gravimetrik İşlemler, Süzme ve Santrifüj',
      lead: 'Analiz türleri, gravimetrik 9 işlem, çöktürme/dekantasyon, dializ, filtrasyon araçları, 5 santrifüj çeşidi, RCF ve santrifüj güvenlik kuralları.',
      formulas: ['Kolloid: 1–100 nm', 'Dializ Zarı: 1–5 nm', 'RCF = ×g', 'Süpernatant Eğimi: 45°'],
      sections: [
        {
          heading: '1. Kimyasal Analizler ve Gravimetrik İşlemler',
          bullets: [
            'Kimyasal analizler amacına göre Kalitatif (nitel) ve Kantitatif (nicel); prensibine göre 1) Gravimetrik, 2) Volumetrik, 3) Enstrümantal olarak 3\'e ayrılır.',
            'Gravimetrik yöntem reaksiyon sonucunun tartım ile bulunmasıdır. 9 temel işlem: Örnek alma, Çöktürme, Süzme (filtrasyon), Yıkama, Kurutma ve yakma, Buharlaştırma, Distilasyon, Kristallendirme, Süblimleşme.',
            'İki çözelti karışınca çözünmeyen katının ayrılması çökme, katı çökelek, işlem çöktürmedir. Üstteki duru sıvıyı çökeleği bulandırmadan aktarma işlemine dekantasyon (aktarma) denir.'
          ]
        },
        {
          heading: '2. Süzme (Filtrasyon), Dializ ve Ayırma Hunisi',
          bullets: [
            'Süzme: 60° koni/çok katlı kantitatif süzgeç kağıtları, Gooch süzgeçleri, gözenekli (poroz) asbestsiz porselen süzgeçler. Vakumla hızlı süzmede delikli porselen Buchner hunisi + Nuçe erleni kullanılır.',
            'İnce/hafif katılar → Santrifüj. Santrifüjle ayrılamayan kolloidal tanecikler (1–100 nm) → Dializ (1–5 nm porlu yarı geçirgen zar: selofan, hayvan derisi, parşömen). Heterojen sıvı-sıvı → Ayırma hunisi.'
          ]
        },
        {
          heading: '3. Santrifüj Cihazı, 5 Çeşidi ve Güvenlik Kuralları',
          bullets: [
            'Yapısı: Rotor (kafes), çevirme mili (şaft), elektrik motoru; açma düğmesi, zamanlayıcı, hız kontrolü, takometre, fren, opsiyonel soğutucu. Amaç: Serum/plazma, idrar, BOS, vücut sıvısı ayrımı ve hücre yoğunlaştırma.',
            '5 Çeşit (Ma-K-Va-S-Mi): Masaüstü (az yer; doku kültürü, protein, DNA/RNA), Klinik (hastane; kan, plazma, serum), Vakum (numune konsantre, ısı/gaz ayırma; genomik, ilaç), Soğutmalı (dönme ısısını önler, ısıya duyarlı maddeler), Mikro (en çok tercih edilen tezgah üstü; kan/DNA).',
            'RCF (Rölatif Santrifüj Kuvveti): İki fazı ayırma gücü; yerçekiminin katı (3000×g, 5000×g, 10000×g).',
            'Güvenlik & Aktarım: Tüpler karşılıklı, simetrik, eşit ağırlıkta olmalı (tek tüpte karşısına su dolu denge tüpü; yoksa titreşim/kırılma/bozulma). Çalışırken kapak açılmaz, durmadan açılmaz, elle durdurulmaz. İşlem sonrası tüp 45° eğimle sarsılmadan tutulur, üst faz (süpernatant) yavaşça aktarılır.'
          ]
        }
      ],
      examHits: [
        '5 santrifüj çeşidini ve kullanım alanlarını yazınız.',
        'Santrifüj kullanım ve dengeleme kurallarını + süpernatant aktarımını (45°) anlatınız.',
        'Dekantasyon, dializ (1–100 nm / 1–5 nm) ve vakum süzme (Buchner + Nuçe) kavramlarını açıklayınız.'
      ]
    },
    {
      pdf: 't7',
      phase: 'final',
      badge: '🔥 Vize Sonrası • Final Ağırlıklı',
      title: 'Lab T7 — Enstrümantal Analiz ve Spektrofotometre',
      lead: 'Spektrofotometrenin 5 bölümü, çeşitleri, stabilite ve hata kaynakları, biyomolekül analiz metotları ve mikrobiyolojik türbidite ölçümü.',
      formulas: ['VIS: Tungsten', 'UV: Döteryum', 'Modern Aralık: 200–2500 nm'],
      sections: [
        {
          heading: '1. Enstrümantal Gruplar ve 5 Ana Bölüm',
          bullets: [
            'Enstrümantal yöntemler: Spektroskopik, Elektrokimyasal ve Kromatografik analiz.',
            'Spektrofotometre (kolorimetre) absorbe edilen veya geçen ışın miktarını ölçer. 5 ana bölümü: 1) Işın kaynağı (VIS: Tungsten; UV: Döteryum/H), 2) Monokromatör (kolorimetrede filtre), 3) Küvet (cam/kuvartz/plastik), 4) Fototüpler (foton detektörleri), 5) Fotometre / Yazıcı.',
            'Dizayna göre 3 çeşit: Tek Işınlı, Çift Işınlı, Çift Işınlı ve Çift Kanallı. Modern cihazlar 200–2500 nm (UV/VIS/IR) tarar ve kalibrasyon eğrisiyle doğrudan konsantrasyon verir.'
          ]
        },
        {
          heading: '2. Stabilite Faktörleri ve 3 Grup Hata Kaynağı',
          bullets: [
            'Stabiliteyi etkileyen 4 faktör: Ani sıcaklık değişimleri, laboratuvar kontaminantları (asit buharı, organik çözücüler), elektrik-voltaj değişimleri, temizlik şartları.',
            '3 grup hata kaynağı: 1) Standart madde tartım/dilüsyon hataları, 2) Çalışma şartları (kontaminant, bekletme, oksidasyon) ve küvet hataları (kalınlık, genişlik, malzeme, iç/dış bulaşık), 3) Cihaz aksamı hataları (lamba, fototüp, yazıcı, kalibrasyon).'
          ]
        },
        {
          heading: '3. Biyomolekül Metotları ve Mikrobiyolojik Kullanım',
          bullets: [
            'Lambert-Beer kanununun geçerli olduğu ortamlarda kantitatif analiz + diğer cihazlarda detektör olarak kullanılır.',
            'Karbonhidrat: Fenol-sülfürik asit | Aminoasit: Ninhidrin | Protein: UV absorbans, Biüret, Lowry, Bradford, S-H/S-S (ayrıca α-heliks ve H bağları için difference spektroskopisi). Ayrıca DNA/RNA, kolesterol, vitamin, mineral (P, Ca, Fe), ATP/ADP, toksinler.',
            'Mikrobiyoloji: Hücre süspansiyonlarının türbiditesi (bulanıklığı) ölçülür; her mikroorganizma için ayrı standart kurve gerekir. Avantaj: kolay, hızlı, örneği tahrip etmez. Dezavantaj: hassasiyeti nispeten düşüktür.'
          ]
        }
      ],
      examHits: [
        'Spektrofotometrenin 5 ana bölümünü ve görevlerini yazınız.',
        'Stabiliteyi etkileyen 4 faktör ve 3 grup hata kaynağını maddeler halinde belirtiniz.',
        'Karbonhidrat, aminoasit, protein tayin yöntemlerini ve mikrobiyolojik ölçümün avantaj/dezavantajını yazınız.'
      ]
    },
    {
      pdf: 'spek',
      phase: 'final',
      badge: '🔥 Vize Sonrası • Final Ağırlıklı',
      title: 'Spektrofotometre PDF — Beer-Lambert, Blank, UV-GB ve Optik Ağlar',
      lead: 'Özel dalga boyları (260/595/700 nm), Beer-Lambert grafiği, referans (blank) çözelti mantığı, vakumlu UV, tek/çift ışın yolu ve optik ağlar.',
      formulas: ['A = log(I₀ / I₁)', 'DNA: 260 nm • BSA/Bradford: 595 nm • Klorofil: 700 nm', 'λ = d(sin α + sin β) / n'],
      sections: [
        {
          heading: '1. Beer-Lambert Teoremi, Grafik ve Özel Dalga Boyları',
          bullets: [
            'Özel dalga boyları: DNA → 260 nm; Bradford protein kompleksi (standart: BSA — Bovine Serum Albumin) → 595 nm; Klorofil → 700 nm.',
            'Beer-Lambert: A = log(I₀ / I₁). Derişim-absorbans grafiği belirli bir değere kadar lineer artar; yüksek derişimde ışık geçecek aralıklar moleküllerle dolup tüm ışık absorblandığından negatif artışla sabit değere yaklaşır.'
          ]
        },
        {
          heading: '2. Referans (Blank) Çözelti ve UV-GB Spektroskopisi',
          bullets: [
            'Referans (Blank/Kör): İçinde incelenecek madde OLMAYAN çözelti (su + indikatör + varsa tampon); cihazı sıfırlar (A = 0, %100 geçirgenlik). Saf su kullanılmaz çünkü örnek ile saf su arası absorbans farkı açılır, ölçüm hassasiyeti düşer.',
            'UV-GB Spektroskopisi: Bağ elektronlarının uyarılması (160–780 nm; fonksiyonel grup tanıma ve nicel tayin). Cihazlar 200–900 nm çalışır; 200 nm altında havadaki N₂ ve O₂ absorpsiyon yaptığı için vakumlu UV cihazı gerekir.'
          ]
        },
        {
          heading: '3. Tek vs Çift Işın Yolu, Işıma Kaynağı ve Optik Ağlar',
          bullets: [
            'Tek ışınlıda her dalga boyunda çözücüye karşı %0 ve %100 geçirgenlik ayrı ayarlanır. Çift ışınlıda ışık iki eşit demete bölünüp eş zamanlı örneğe ve çözücüye gönderilir → süre kısalır, sürekli karşılaştırma yapılır.',
            'Işıma kaynağı 3 şartı: Enerjisi büyük olmalı, sürekli spektrum vermeli, enerjisi sabit olmalı. (UV: Döteryum 160–360 nm; Görünür: Tungsten halojen / Ksenon ark 320–2500 nm).',
            'Monokromatörün 3 kısmı: Giriş-çıkış aralıkları, mercek sistemi, dispersiyon sistemi (prizma veya optik ağ).',
            'Optik Ağlar (Grating): 1) Geçirgen optik ağlar (cam üzerinde cm\'de ~6000 eşit çizgi), 2) Yansıtma optik ağları (cilalı oluklu metal). Eşitlik: λ = d(sin α + sin β) / n.'
          ]
        }
      ],
      examHits: [
        'Neden referans (blank) çözelti olarak saf su kullanılmaz?',
        '200 nm altında neden vakumlu UV cihazı gerekir ve tek vs çift ışın yollu cihaz farkı nedir?',
        'Beer-Lambert grafiği neden yüksek derişimlerde doğrusal kalmaz?'
      ]
    },
    {
      pdf: 'krom',
      phase: 'final',
      badge: '🔥 Vize Sonrası • Final Ağırlıklı',
      title: 'KROMATOGRAFİ — İlkeler, Pigmentler, TLC, Rf, Kolon, GC, HPLC ve LC-MS',
      lead: 'Tsvett\'ten modern LC-MS\'e kadar tüm kromatografi mekanizmaları, pigment polaritesi, Rf hesaplaması, GC dedektörleri ve HPLC/LC-MS karşılaştırması.',
      formulas: ['Rf = Leke / Çözücü', 'Kolon: Hekzan:Aseton (70:30)', 'Örn: 1,4/7,7 = 0,18 • 6,0/7,7 = 0,78'],
      sections: [
        {
          heading: '1. Temel İlkeler, Tarihçe ve Sınıflandırma',
          bullets: [
            'Karışımdaki bileşiklerin sabit faz ve hareketli faz arasında farklı dağılımlarına göre ayrılması, saflaştırılması ve tanımlanmasıdır. İlk kez 1903\'te Rus botanikçi Mikhail Tsvett (chroma=renk, graphein=yazmak) bitki pigmentlerini ayırdı.',
            '3 Ana Unsur: Sabit (durgun) faz, Hareketli (mobil) faz ve Etkileşim türü (adsorpsiyon & çözünürlük).',
            'Sınıflandırma: Mekanizmaya göre (Adsorpsiyon, Dağılma, İyon değiştirme, Jel filtrasyon, İyon çifti, Afinite); Uygulamaya göre (Düzlemsel: Kağıt/TLC vs Kolon: GC/HPLC/Süperkritik); Faz tiplerine göre (Sıvı-Katı, Sıvı-Sıvı, Gaz-Katı, Gaz-Sıvı).'
          ]
        },
        {
          heading: '2. Pigmentler, Kağıt, TLC (İTK), Rf ve Kolon',
          bullets: [
            'Pigmentler: Polarlar merkezi vakuolde, apolarlar plastid membranında. Renkler: Karoten (sarı-turuncu), Feofitin A (gri, yoğun — pişmiş bitkide klorofilden Mg ayrılınca), Feofitin B (gri, sadece UV), Klorofil A (mavi-yeşil), Klorofil B (zeytin yeşili), Ksantofil (sarı: violoksantin, lutein).',
            'Kağıt Kromatografisi: Whatman No:1, %95 etil alkol ile sıcak su banyosunda ekstre, çizgi alt uçtan 2 cm yukarıda, mobil faz benzen.',
            'İTK (TLC): Katı-sıvı adsorpsiyon; sabit faz polar silika jel (silisilik asit). Daha APOLAR madde silika jele az tutunup HIZLI gider (yüksek Rf); POLAR madde yavaş gider. Renksiz görüntüleme: UV (254 nm), lipidlerde rhodamin/iyot buharı, aminoasitlerde ninhidrin spreyi.',
            'Rf = Leke mesafesi / Çözücü mesafesi. Sıcaklık ve mobil faz bileşimi Rf\'yi etkiler. Kolon kromatografisinde mobil faz hekzan:aseton (70:30); en apolar olan KAROTEN ilk çıkar.'
          ]
        },
        {
          heading: '3. GC, HPLC, LC-MS ve Enstrümantal Özet',
          bullets: [
            'GC (Gaz Kromatografisi): Uçucu gaz/sıvı/katılar ve düşük polariteli (apolar) bileşikler. 5 bileşen: Taşıyıcı gaz (He, N₂, H₂), Enjektör, Kolon, Kolon fırını (izotermal/sıcaklık programlı), Dedektör.',
            'GC Dedektörleri: FID (organik miktar — "Ne kadar var?"), TCD (genel amaçlı), ECD (halojenli bileşikler), MS (kütle/yapısal tanımlama — "Bu madde ne?").',
            'HPLC: Sıvı mobil faz (hekzan, aseton, asetonitril, metanol); sabit faz silika veya ODS (ters faz). Uçucu olmayan, ısıya duyarlı, yüksek MA, suda çözünen (polar) ilaç/metabolitler. Sabit fazla güçlü etkileşen geç, hareketli fazla etkileşen erken çıkar.',
            'LC-MS: LC ayırır → MS iyonlaştırıp m/z oranına göre tanımlar. Eser düzey (mikotoksin, pestisit, veteriner ilaç kalıntısı) ve kesin tanımlama (MS/MS). HPLC daha ucuz/rutin; LC-MS pahalı ama yüksek duyarlılık/kesin kimlik.',
            'Genel Analitik Gruplar: Kromatografik (GC, HPLC, LC-MS) | Moleküler Spektroskopik (UV-Vis, FTIR) | Atomik/Elementel (AAS, ICP-OES, ICP-MS).'
          ]
        }
      ],
      examHits: [
        'TLC polarite-hız ilişkisini açıklayıp verilen mesafelerden Rf hesaplayınız.',
        'GC\'nin 5 bileşenini ve 4 dedektörünü (FID, TCD, ECD, MS) karşılaştırınız.',
        'HPLC ile LC-MS\'i (veya GC ile HPLC\'yi) çalışma prensibi ve kullanım alanı bakımından karşılaştırınız.'
      ]
    },

    // ==================== 4 VİZE PDF ÖZETİ ====================
    {
      pdf: 't1',
      phase: 'vize',
      badge: '📘 Vize Konusu',
      title: 'Lab T1 — Biyoteknolojiye Giriş ve Laboratuvar Güvenliği Temelleri',
      lead: 'Biyoteknolojinin tanımı, geleneksel vs modern ayrımı, 3 ana katkı alanı ve laboratuvar kazalarının insan kaynaklı doğası.',
      formulas: ['Geleneksel: ~6000 yıl', 'Kazalar → Çoğunlukla İnsan Hatası'],
      sections: [
        {
          heading: '1. Biyoteknoloji ve 3 Katkı Alanı',
          bullets: [
            'Canlı organizmaları ve hücresel/biyomoleküler süreçleri faydalı ürün ve teknolojiler için kullanmadır. Geleneksel: ekmek/peynir (6000 yıl); Modern: gen birleştirme, rekombinant organizmalar, genetik mühendisliği.',
            '3 Ana Katkı: Dünyayı iyileştirmek (aşı, tedavi, kişiselleştirilmiş tıp) • Yakıt sağlamak (enzim/maya biyokatalizör, biyoyakıt, düşük sıcaklık/enerji tasarrufu, atık azaltma) • Beslemek (böcek/herbisit direnci, yüksek verim, az pestisit, mikotoksinsiz ve besleyici gıda).'
          ]
        },
        {
          heading: '2. Laboratuvar Güvenliği Temeli',
          bullets: [
            'Ders çıktıları: Güvenli çalışma, temel lab becerileri, deney planlama, bilimsel grafik oluşturma.',
            'Laboratuvar kazalarının çok azı teknik arızadan, büyük bölümü insan hatalarından kaynaklanır.'
          ]
        }
      ],
      examHits: [
        'Biyoteknolojinin 3 ana katkı alanını örnekleriyle yazınız.',
        'Geleneksel ve modern biyoteknoloji arasındaki fark nedir?'
      ]
    },
    {
      pdf: 't2',
      phase: 'vize',
      badge: '📘 Vize Konusu',
      title: 'Lab T2 — 50 Güvenlik Kuralı, Cam Türleri ve Temel Aletler',
      lead: 'Kritik laboratuvar güvenlik kuralları, bazik/borosilikat/nötr cam türleri ve temel laboratuvar cihaz/cam malzemeleri.',
      formulas: ['Sabit Sıcaklık: 20°C', 'Bazik 580°C • Nötr 790°C • Borosilikat 815°C', 'Genişleme Payı: 1/4'],
      sections: [
        {
          heading: '1. Kritik Güvenlik Kuralları',
          bullets: [
            'Sabit 20°C sıcaklık, acil duş ve göz yıkama istasyonu; tek başına çalışılmaz; beyaz uzun önlük, kapalı ayakkabı, saç toplu, gözlük; yeme-içme yasak.',
            'Asit/baz seyreltirken DAİMA suyun üzerine yavaşça asit eklenir (asla asidin üzerine su değil!).',
            'Cıva dökülürse toz kükürt serpilir (çöpe/lavaboya atılmaz). Uçucularda (benzen, eter, CS₂) açık alev yok; zehirli gaz/asitlerde çeker ocak.',
            'Pipette puar kullanılır (ağızla çekilmez); şişede 1/4 genişleme payı; iki elle (kapak+alt) taşınır; kapak alt yüzüyle masaya konmaz; tüp üstten aşağı ve kimseye dönük olmadan ısıtılır; mikroskop merceği ince mercek kağıdıyla silinir.'
          ]
        },
        {
          heading: '2. Cam Türleri ve Temel Aletler',
          bullets: [
            '3 Cam Türü: Bazik cam (580°C, ani ısıda çatlar, bazlara dayanıklı, volümetrik kaplar), Asidik/Borosilikat cam (Pyrex/Duran 50, 815°C, ısı şokuna dayanıklı; kuvvetli baz & sıcak fosforik asit etkir), Nötr cam (790°C, ısı şokuna dayanıklı).',
            'Önemli Aletler: Claisen balonu (vakum distilasyonu), Soğutucular (Liebig/düz, boğumlu, spiralli), Rotavapor (vakumda su banyosunda bozunmadan uçurma), Desikatör (nemden uzak saklama), Büret (titrasyon), Etüv (kurutma/sterilizasyon), Çeker ocak, Magnet, Baget, Mezür, Eppendorf, Hassas terazi.'
          ]
        }
      ],
      examHits: [
        'Asit seyreltme ve cıva dökülmesinde yapılması gerekenleri açıklayınız.',
        '3 cam türünü sıcaklık ve dayanım özellikleriyle karşılaştırınız.',
        'Rotavapor, Desikatör, Claisen balonu ve Büretin görevlerini yazınız.'
      ]
    },
    {
      pdf: 't3',
      phase: 'vize',
      badge: '📘 Vize Konusu',
      title: 'Lab T3 — Çözelti Hazırlama, Molarite, Dilüsyon, pH ve Tamponlar',
      lead: 'SOP ve etiketleme kuralları, yüzde/molarite hesapları, 1/10 vs 1:10 dilüsyon, pH ölçümü ve biyolojik tampon sistemleri.',
      formulas: ['Kütle = M × V(L) × MA', 'C₁V₁ = C₂V₂', 'pH = −log[H⁺]', 'Kan pH: 7,35–7,45'],
      sections: [
        {
          heading: '1. Çözelti Hazırlama, Konsantrasyon ve Dilüsyon',
          bullets: [
            'Kurallar: SOP + çift kontrol + şişeyi önce ve sonra 2 kez oku + doldurmadan ÖNCE etiketle (ad, baş harfler, tarih) + Çözelti Hazırlama Formu.',
            'Yüzde: w/v (g/100 mL), v/v (mL/100 mL), w/w (g/100 g). Molarite (M = mol/L; Avogadro = 6,02×10²³; Kütle = M × V(L) × MA).',
            'Dilüsyon: 1/10 (toplam 10 birim) vs 1:10 (1+10 = toplam 11 birim!). C₁V₁ = C₂V₂. Seri seyreltme çok küçük hacimler (0,5 µL) doğru ölçülemediğinde kullanılır; Seyreltme faktörü = (V₁+V₂)/V₁.'
          ]
        },
        {
          heading: '2. pH Ölçümü ve Tampon Çözeltiler',
          bullets: [
            'Organik asitler (−COOH: asetik, formik, oksalik). pH = −log[H⁺]. Elektrometrik (pH metre — en hassas, pH 7 ve 4/10 kalibrasyon) vs Kalorimetrik (indikatörler). Elektrot kurumamalı; koruma kabına yosun tuttuğu için distile su KONULMAZ (musluk suyu/hafif asidik çözelti konur).',
            'Tampon: Zayıf asit + eşlenik baz (veya zayıf baz + eşlenik asit); pH değişimine direnir. Saf suyun tampon kapasitesi YOKTUR.',
            'Kan pH\'ı 7,35–7,45 (7,4) — tamponlar: HCO₃⁻, HPO₄²⁻, plazma proteinleri. Düşmesi = asidozis; yükselmesi = alkalozis (hiperventilasyon/yüksek dağ). Enzim optimumu genelde pH 6–8. Stok tampon: 10X TAE (Tris asetat, Sodyum asetat, EDTA).'
          ]
        }
      ],
      examHits: [
        'Molarite veya C₁V₁ = C₂V₂ hesaplama problemi + 1/10 ile 1:10 farkı.',
        'pH metre elektrotu neden distile suya konulmaz?',
        'Tampon çözelti tanımı, kan pH tamponları ve asidozis/alkalozis.'
      ]
    },
    {
      pdf: 't4',
      phase: 'vize',
      badge: '📘 Vize Konusu',
      title: 'Lab T4 — Sterilizasyon Yöntemleri',
      lead: 'Isı (kuru ve yaş), UV/iyonize radyasyon ve filtre ile sterilizasyon yöntemleri, kritik sıcaklık/süre değerleri ve direnç sırası.',
      formulas: ['Pastör: 170°C 1s / 160°C 2s / 150°C 2,5s', 'UHT: 145°C 4sn → 22°C', 'UV: 220–300 nm', 'Filtre: 0,22–0,45 µm'],
      sections: [
        {
          heading: '1. Isı ile Sterilizasyon (Kuru Isı ve Yaş Isı)',
          bullets: [
            'Sterilizasyon: Virüsler dahil tüm mikroorganizmaların öldürülmesi/uzaklaştırılması. Isı proteinleri denatüre eder (basit, ucuz, hızlı, toksik artık yok).',
            'Kuru Isı: Alevden geçirme/yakma (öze, iğne, pens, tüp ağzı); Pastör fırını (170°C 1s, 160°C 2s, 150°C 2,5s — cam/metal ve otoklavlanamayan yağ/parafin/vazelin/toz); UHT (sütte 145°C 4 sn → hızla 22°C).',
            'Yaş Isı: Kaynatma (100°C 30 dk, tartışmalı); Tindalizasyon (ısıya hassas sıvı besiyeri/serum/aşı; Ben Mari\'de 3 gün üst üste 60°C 1s veya 80–100°C 30 dk); Basınçsız buhar (Koch/Arnold kazanı); Basınçlı buhar (Otoklav — 100°C üstü, en yaygın ve güvenilir).'
          ]
        },
        {
          heading: '2. Radyasyon ve Filtre ile Sterilizasyon',
          bullets: [
            'UV (220–300 nm): DNA absorbe eder → mutasyon/ölüm (laminer kabin yüzeyi ve oda havası).',
            'İyonize radyasyon: OH ve H radikalleri oluşturur. Direnç sırası: İnsan (~10 Gy) < Fungus (500 Gy) < Bakteri (200–3300 Gy) < Virüs (4500–15000 Gy — en dirençli).',
            'Filtre (Süzme): Isıyla bozulan sıvılar (0,22–0,45 µm nitroselüloz membran) ve hava. 3 çeşit: Derin (HEPA — kabin havası), Membran (sıvılarda en yaygın), Nükleopor (10 µm polikarbonat, SEM izolasyonu).'
          ]
        }
      ],
      examHits: [
        'Pastör fırını sıcaklık-sürelerini, UHT\'yi ve Tindalizasyon protokolünü yazınız.',
        'Otoklav ile Pastör fırınını karşılaştırınız.',
        'İyonize radyasyona direnç sırasını ve 3 filtre çeşidini yazınız.'
      ]
    }
  ]
};
