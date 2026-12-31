export function routeGuide(en: boolean) {
  const t = (id: string, english: string) => en ? english : id;
  const stop = (name: string, travel: string, stay: string, text: string, slug = "-") =>
    ({ name, travel, stay, text, slug });
  const bantul = "https://jelajahbantul.bantulkab.go.id/listings/";
  const diy = "https://visitingjogja.jogjaprov.go.id/";
  return {
    title: t("Peta rute Yogyakarta dan Pinus Pengger | 5 pilihan", "Yogyakarta route map | Pinus Pengger and four alternatives"),
    description: t("Pilih satu dari lima rute di Yogyakarta. Bandingkan waktu perjalanan, tempat singgah dan cara memesan kunjungan dari Kotagede hingga Pinus Pengger.", "Choose one of five Yogyakarta routes. Compare travel times, stops and bookings for Pinus Pengger, Kotagede, Nglanggeran and more."),
    heading: t("Peta Yogyakarta dari kota hingga Pinus Pengger", "Yogyakarta route map from the city to Pinus Pengger"),
    intro: t("Ingin ke Pinus Pengger? Pilih C. Di Patuk, arah ke danau buatan Nglanggeran berbeda dari jalan ke selatan menuju hutan. Pilih satu cabang agar tak perlu kembali ke simpang saat hari mulai gelap. Tanpa mobil, pertimbangkan A atau D. Untuk belajar langsung dari perajin, sisihkan satu pagi untuk E.", "For Pinus Pengger, take C. At Patuk the road towards Nglanggeran reservoir splits away from the southbound forest road. Pick one branch to avoid doubling back at dusk. Without a car, try A or D. For time with village artisans, save a morning for E."),
    timing: t("Mulai dan kembali di sekitar Titik Nol Kilometer. Angka pertama tiap rute adalah waktu ke titik awal. Total termasuk jeda, antre dan perjalanan pulang. Ini alokasi waktu, bukan jadwal. Cek lalu lintas dan jam masuk terakhir sebelum berangkat.", "Start and finish near Kilometer Zero. The first transfer gets you to the first stop. Totals allow for a break, queues and the return trip. These are planning allowances. Check traffic and last admission before leaving."),
    routes: [
      {
        key:"A", color:"#883d24", area:"Kotagede", theme:t("Jejak Mataram","Mataram heritage"), hours:"3–4",
        plan:t("Untuk pejalan kaki pagi. Mulai di pasar, lalu ikuti Jalan Watu Gilang ke selatan. Sepakati titik jemput di jalan besar dekat kompleks. Sisakan 25–45 menit naik mobil ke kota.", "For morning walkers. Start at the market and follow Jalan Watu Gilang south. Agree on a pickup on the main road near the complex. Allow 25–45 minutes by car back to town."),
        stops:[
          stop("Pasar Kotagede",t("Mobil 25–45","Car 25–45"),"25–35",t("Sarapan sebelum lorong ramai. Bayar langsung di warung, lalu keluar di sisi barat pasar.", "Have breakfast before the aisles fill. Pay the stall directly and leave by the west side.")),
          stop("Masjid Gedhe Mataram",t("Jalan kaki 10–20","Walk 10–20"),"20–30",t("Amati gapura bata dari luar. Tanyakan izin dan ketentuan sumbangan sebelum masuk halaman. Hindari waktu salat.", "Look for the brick gates from outside. Ask about courtyard access and donations, and avoid prayer times.")),
          stop("Makam Raja Mataram",t("Jalan kaki 3–8","Walk 3–8"),"15–25",t("Akhiri pagi di gerbang makam dalam kompleks. Jika ingin berziarah, tanyakan dahulu hari kunjung, busana dan biaya kepada juru kunci.", "End the morning at the tomb gate in the same compound. For an interior visit, ask the custodian ahead about visiting days, dress and fees."))
        ],
        sources:[["Kotagede",diy+"12706/masjid-mataram-kotagede/"]]
      },
      {
        key:"B", color:"#336341", area:"Nglanggeran", theme:t("Batuan dan air","Rock and water"), hours:"5–7",
        plan:t("Untuk pengamat alam. Lewat Jalan Wonosari, lanjut ke timur dari Patuk. Pesan pemandu desa lebih dulu untuk jalan pendek di kaki gunung. Sediakan 60–90 menit untuk pulang dengan mobil.", "For nature watchers. Follow Jalan Wonosari and continue east from Patuk. Arrange a village guide ahead for a short foothill walk. Keep 60–90 minutes for the drive home."),
        stops:[
          stop("Bukit Bintang",t("Mobil 40–70","Car 40–70"),"15–20",t("Pagi hari, lihat batas dataran kota dari tempat singgah yang punya parkir. Cek biaya parkir atau pesanan minimum. Lewati jika hanya bahu jalan yang tersedia.", "In the morning, trace the edge of the city plain from a stop with parking. Ask about parking fees or minimum orders. Skip it if only the shoulder is available.")),
          stop("Gunung Api Purba Nglanggeran",t("Mobil 15–30","Car 15–30"),"60–90",t("Dari pintu masuk, minta rute pendek untuk melihat bongkah vulkanik sebelum terik. Pastikan harga tiket dan jasa pemandu. Pendakian puncak perlu waktu tersendiri.", "From the entrance, ask for a short circuit to see volcanic blocks before the heat builds. Check admission and guide charges. A summit hike needs its own time budget.")),
          stop("Embung Nglanggeran",t("Mobil 10–20","Car 10–20"),"30–45",t("Menjelang siang, lihat tampungan air dan kebun dari jalur pengunjung. Cek tiket tersendiri di loket. Bila tangga licin, batalkan.", "Late morning, look across the hillside reservoir and orchards from the visitor path. Check for a separate ticket at the gate. Skip the steps if slippery."))
        ],
        sources:[["Bukit Bintang",diy+"12327/bukit-bintang-patuk/"],[t("Akses desa","Village access"),"https://gunungapipurba.com/pages/detail/lokasi-xtpDpmY2Stc6"],["Embung","https://gunungapipurba.com/posts/detail/embung-nglanggeran"],["Desa Wisata Nglanggeran","https://www.gunungapipurba.com/"]]
      },
      {
        key:"C", color:"#245e80", area:"Patuk → Dlingo", theme:t("Panorama bukit","Ridge views"), hours:"6–8",
        plan:t("Untuk fotografer. Jalur pedalaman ini mengikuti punggung bukit ke selatan. Pesan mobil pulang pergi sebelum berangkat, termasuk waktu tunggu. Dari Becici sisakan 60–100 menit ke kota.", "For photographers. This inland route follows the hills south for views over the plain. Book a round trip including waiting time before leaving. Reserve 60–100 minutes from Becici back to town."),
        stops:[
          stop("HeHa Sky View",t("Mobil 45–75","Car 45–75"),"35–50",t("Mulai menjelang siang setelah memastikan jam buka. Pilih satu sudut panorama dan cek biaya spot foto di luar tiket masuk.", "Start late morning after checking opening time. Pick one panorama and check which photo sets cost extra beyond admission."),"heha-sky-view"),
          stop("Pinus Pengger",t("Mobil 10–25","Car 10–25"),"60–90",t("Setelah makan siang, ikuti jalur teduh ke instalasi yang dibuka. Tanyakan biaya foto di loket. Jika antre panjang, pilih antara menunggu di sini dan lanjut ke Becici.", "After lunch, take the shaded path to an open installation. Ask at the gate about photo fees. If the queue is long, choose between waiting here and continuing to Becici."),""),
          stop("Puncak Becici",t("Mobil 15–30","Car 15–30"),"40–60",t("Datang sore selagi terang. Pastikan tiket dan batas waktu keluar di pintu masuk. Nikmati siluet pinus dari jalur resmi lalu kembali sebelum gelap.", "Arrive with daylight to spare. Confirm admission and closing time at the entrance. Frame the pine silhouettes from the marked path and head back before dark."),"puncak-becici")
        ],
        sources:[["HeHa","https://hehaskyview.com/"],["Pengger",bantul+"Pinus-Pengger"],["Becici",bantul+"Puncak-Becici"]]
      },
      {
        key:"D", color:"#694982", area:"Taman Pintar", theme:t("Sains keluarga","Family science"), hours:"3–4",
        plan:t("Tiga zona di satu kompleks untuk anak yang suka mencoba. Berangkat pagi lewat Jalan Panembahan Senopati. Cek tiket gabungan Oval–Kotak dan aturan rombongan sebelum datang. Jalan kembali ke Titik Nol sekitar 5–15 menit.", "Three zones on one campus for hands-on learners. Walk along Jalan Panembahan Senopati in the morning. Check the Oval–Kotak ticket and group arrangements ahead. Allow 5–15 minutes to walk back to Kilometer Zero."),
        stops:[
          stop("Zona Playground",t("Jalan kaki 5–15","Walk 5–15"),"20–30",t("Mulai di luar sebelum panas. Cek permainan yang dibuka dan berbayar di papan informasi. Saat hujan langsung ke loket gedung.", "Start outdoors while it is cool. Check the board for open activities and charges. In rain go straight to the indoor ticket desk.")),
          stop("Gedung Oval",t("Jalan kaki 5–10","Walk 5–10"),"35–50",t("Pagi hari, tunjukkan tiket di pintu. Pilih satu percobaan lalu minta anak menebak hasilnya sebelum mencoba.", "In the morning, show your ticket at the entrance. Pick one experiment and let children predict the result before trying it.")),
          stop("Gedung Kotak",t("Jalan kaki 5–10","Walk 5–10"),"40–60",t("Menjelang makan siang, ikuti alur petugas. Coba satu alat peraga lagi dan tanyakan biaya tambahan sebelum ikut kegiatan khusus.", "Before lunch, follow staff directions to the next hall. Try one more exhibit and ask about extra fees before joining a special activity."))
        ],
        sources:[["Taman Pintar","https://pariwisata.jogjakota.go.id/detail/index/43502/taman-pintar-yogyakarta--wisata-edukasi-interaktif-yang-menyenangkan-2026-11-09"]]
      },
      {
        key:"E", color:"#805908", area:"Wukirsari", theme:t("Dapur dan kriya desa","Village food and crafts"), hours:"5–7",
        plan:t("Untuk pencinta kriya. Atur kunjungan lewat pengelola desa sebelum memilih tanggal. Minta lokasi kedua sanggar dan harga per orang. Bila pasar libur, sarapan di kota lalu langsung ke Giriloyo. Pulang dari Pucung dengan mobil sekitar 40–70 menit.", "For craft enthusiasts. Contact the village before choosing a date. Get both workshop pins and per-person prices. On non-market days, eat in town and drive directly to Giriloyo. Allow 40–70 minutes by car back from Pucung."),
        stops:[
          stop("Pasar Sor Jati",t("Mobil 40–70","Car 40–70"),"25–40",t("Bantul mencantumkan Minggu Legi, sekali tiap 35 hari. Pastikan tanggal dulu. Datang pagi ke Cengkehan dan bayar langsung untuk mencicipi tiwul.", "Bantul lists Minggu Legi, one Sunday every 35 days. Confirm the date first. Get to Cengkehan early and buy a portion of tiwul at a stall.")),
          stop("Batik Giriloyo",t("Mobil 10–20","Car 10–20"),"60–90",t("Pesan sesi pagi untuk mencoba canting. Tanyakan apakah bahan dan penyelesaian kain termasuk. Sisakan waktu untuk mengambil hasilnya.", "Reserve a morning session to draw wax lines with a canting. Ask if materials and finishing are included. Leave time to collect the cloth.")),
          stop("Wayang Kulit Pucung",t("Mobil 10–25","Car 10–25"),"35–55",t("Menjelang siang, bandingkan lubang tatahan dengan warna pada wayang jadi. Sepakati biaya demonstrasi dan izin foto dengan perajin lebih dulu.", "Around midday, compare the punched patterns with the colour on a finished puppet. Agree on demonstration fees and photo permission with the maker in advance."))
        ],
        sources:[["Pasar Sor Jati",bantul+"pasar-sorjati"],["Giriloyo",bantul+"Batik%20Giriloyo"],["Pucung","https://bantulpedia.bantulkab.go.id/layanan/pariwisata/jelajah/121?id=121"],["Wukirsari",bantul+"wukirsari"]]
      }
    ],
    tips:[
      t("Saat musim hujan, cek prakiraan untuk kecamatan tujuan sebelum naik. Jika terdengar guntur, hentikan kegiatan luar dan berlindung di bangunan tertutup. Saat kemarau, bawa air dan hindari jalur terbuka tengah hari.", "In the wet season, check the forecast for your district before heading uphill. If you hear thunder, stop outdoor activities and shelter inside a building. In dry weather, bring water and avoid exposed paths at midday."),
      t("Simpan peta luring, nomor sopir, bukti pesanan dan salinan dokumen perjalanan serta asuransi secara aman. Siapkan rupiah kecil untuk parkir dan pasar. Tanyakan dulu apakah kartu diterima. Isi daya ponsel sebelum ke bukit.", "Save offline maps, your driver’s number and reservations. Keep secure copies of travel documents and insurance. Carry small rupiah notes for parking and markets. Ask before relying on cards. Charge your phone before heading into the hills."),
      t("Kenakan pakaian sopan di kompleks ibadah dan minta izin sebelum memotret orang. Simpan barang berharga saat pasar ramai. Untuk bantuan polisi hubungi 110.", "Cover shoulders and knees at religious sites and ask before photographing people. Secure valuables in busy markets. Call 110 for police assistance.")
    ],
    faq:[
      [t("Rute mana yang paling ringkas tanpa mobil?","Which route is shortest without a car?"),t("D bisa ditempuh berjalan kaki dari Titik Nol. Jika hanya punya dua jam, pilih bagian dalam gedung dan batasi antrean.", "Walk D from Kilometer Zero. With just two hours, focus on the indoor halls and set a limit on queue time.")],
      [t("Bisa menggabungkan Pengger dan embung dalam satu sore?","Can I fit Pengger and the reservoir into one afternoon?"),t("Keduanya berbeda arah dari Patuk. Pilih B untuk embung atau C untuk Pengger agar perjalanan pulang tidak bergantung pada sisa cahaya.", "They lie on different branches from Patuk. Choose B for the reservoir or C for Pengger to keep daylight for the return.")],
      [t("Bagaimana jika ingin menunggu senja di Pengger?","What if I want sunset at Pengger?"),t("Akhiri C di Pengger dan lewati Becici. Pastikan jam keluar dan jemputan setelah gelap sebelum membeli tiket.", "End C at Pengger and skip Becici. Confirm exit time and an after-dark pickup before paying admission.")],
      [t("Apakah Pasar Sor Jati buka setiap Minggu?","Does Pasar Sor Jati run every Sunday?"),t("Hanya Minggu Legi menurut daftar Bantul. Minta pengelola desa mengonfirmasi tanggal sebelum memesan sesi batik.", "Bantul lists Minggu Legi only. Ask the village to confirm the date before booking batik.")]
    ]
  };
}
