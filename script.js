// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [

{
  id: 101,
  soal: "Teks akademik menggunakan bahasa yang jelas dan formal. Bahasa yang formal berarti tidak menggunakan slang atau bahasa sehari-hari, dan harus sesuai dengan kaidah bahasa yang berlaku.\n\nCiri bahasa dalam teks akademik adalah menggunakan ....",
  opsi_a: "bahasa santai dan tidak baku",
  opsi_b: "banyak kata-kata kasar untuk menegaskan argumen",
  opsi_c: "kalimat pendek dan tidak terstruktur",
  opsi_d: "bahasa yang formal dan sesuai kaidah",
  jawaban: "D",
  rationale: "Bahasa dalam teks akademik harus bersifat formal, baku, jelas, dan sesuai dengan kaidah bahasa yang berlaku agar mudah dipahami dan memiliki nilai ilmiah."
},
{
  id: 102,
  soal: "Ciri dari teks akademik yang dijelaskan oleh Tanod, dkk. (2022) sebagai \"sederhana\" dalam penulisan teks akademik berarti ....",
  opsi_a: "teks tidak dilebih-lebihkan dan langsung pada inti permasalahan",
  opsi_b: "teks ditulis dengan gaya bahasa santai dan kasual",
  opsi_c: "teks ditulis tanpa mempertimbangkan aspek kebahasaan formal",
  opsi_d: "teks menggunakan bahasa sehari-hari agar mudah dipahami",
  jawaban: "A",
  rationale: "Ciri 'sederhana' dalam teks akademik berarti penyampaian gagasan dilakukan secara lugas, tidak berlebihan, dan langsung pada inti permasalahan dengan tetap menggunakan bahasa ilmiah."
},
{
  id: 103,
  soal: "Bagian teks akademik yang perlu dianalisis untuk memastikan adanya latar belakang masalah, alasan pentingnya tulisan, kebaruan, dan tujuan penulisan adalah ....",
  opsi_a: "pendahuluan",
  opsi_b: "metode rujukan",
  opsi_c: "daftar pustaka",
  opsi_d: "tahap penyuntingan",
  jawaban: "A",
  rationale: "Bagian pendahuluan memuat latar belakang, urgensi penelitian, kebaruan, rumusan masalah, dan tujuan penulisan sehingga menjadi bagian yang dianalisis untuk memastikan unsur-unsur tersebut ada."
},
{
  id: 104,
  soal: "Bacalah kalimat berikut.\n\n\"Dalam penelitian ini, penulis menemukan bahwa banyaknya kosakata Bahasa Sasak mengalami kepunahan karena tidak terpakai, tetapi beberapa komunitas pecinta bahasa daerah masih berupaya untuk melestarikannya, atau mereka mengadakan program pelatihan bahasa Sasak.\"\n\nKonjungsi yang tepat untuk memperbaiki kalimat tersebut, yaitu ....",
  opsi_a: "dan",
  opsi_b: "tetapi",
  opsi_c: "atau",
  opsi_d: "meskipun",
  jawaban: "A",
  rationale: "Kata hubung yang tepat adalah 'dan' karena menggabungkan dua upaya yang dilakukan komunitas, yaitu melestarikan bahasa dan mengadakan program pelatihan."
},
{
  id: 105,
  soal: "Dalam teks akademik, bagian yang paling tepat dianalisis sebagai bagian utama yang mengembangkan gagasan, menyajikan argumen, menggunakan teori, serta memaparkan hasil atau temuan adalah ....",
  opsi_a: "judul",
  opsi_b: "pendahuluan",
  opsi_c: "isi atau pembahasan",
  opsi_d: "daftar pustaka",
  jawaban: "C",
  rationale: "Bagian isi atau pembahasan merupakan inti teks akademik yang berfungsi mengembangkan gagasan, menyajikan teori, argumen, analisis, serta hasil atau temuan penelitian."
},
{
  id: 106,
  soal: "Berikut ini yang menjadi fokus utama saat mengidentifikasi gagasan utama dalam teks akademik yaitu ....",
  opsi_a: "menemukan gaya penulisan penulis",
  opsi_b: "mencari pernyataan tesis atau kalimat topik",
  opsi_c: "mengevaluasi argumen yang disampaikan",
  opsi_d: "menghitung jumlah kata dalam teks",
  jawaban: "B",
  rationale: "Gagasan utama dalam teks akademik umumnya terdapat pada pernyataan tesis atau kalimat topik yang menjadi inti pembahasan."
},
{
  id: 107,
  soal: "Dalam penulisan akademik, penting untuk menggunakan istilah yang tepat dan menghindari bahasa gaul atau informal. Hal ini berkontribusi pada kesan profesional dari tulisan.\n\nPerhatikan contoh kalimat berikut:\n\n\"Sebenarnya, banyak yang bilang pendidikan itu penting, tapi nyatanya masih banyak yang gak peduli.\"\n\nBerikut perbaikan dari kalimat di atas agar memenuhi standar teks akademik, kecuali ....",
  opsi_a: "mengganti \"Sebenarnya\" dengan \"Dalam kenyataannya\"",
  opsi_b: "mengganti kata \"peduli\" menjadi \"perduli\"",
  opsi_c: "mengganti \"banyak yang bilang\" dengan \"banyak studi menunjukkan\"",
  opsi_d: "mengganti \"gak peduli\" dengan \"tidak menunjukkan perhatian\"",
  jawaban: "B",
  rationale: "Pilihan B tidak tepat karena bentuk baku yang benar adalah 'peduli', bukan 'perduli'. Pilihan lainnya merupakan perbaikan agar kalimat lebih sesuai dengan ragam bahasa akademik."
},
{
  id: 108,
  soal: "Jika \"menganalisis\" diubah menjadi nomina, bentuk yang tepat ialah ....",
  opsi_a: "menganalisis",
  opsi_b: "analisis",
  opsi_c: "analisiskan",
  opsi_d: "penganalisisan",
  jawaban: "B",
  rationale: "Nomina dari verba 'menganalisis' adalah 'analisis'. Bentuk ini digunakan untuk menyatakan proses atau hasil pengkajian terhadap suatu objek."
},
{
  id: 109,
  soal: "Prinsip yang paling tepat dalam menyusun rangkuman teks akademik adalah ....",
  opsi_a: "menyalin seluruh kalimat asli tanpa perubahan",
  opsi_b: "menyusun ulang kalimat dengan bahasa sendiri tanpa mengubah inti gagasan",
  opsi_c: "menambahkan opini penulis rangkuman terhadap isi teks",
  opsi_d: "menerjemahkan teks asli secara bebas",
  jawaban: "B",
  rationale: "Rangkuman yang baik disusun menggunakan kata-kata sendiri dengan tetap mempertahankan inti gagasan dan makna dari teks asli tanpa menambahkan opini pribadi."
},
{
  id: 110,
  soal: "Perhatikan teks berikut.\n\n\"Globalisasi adalah proses yang menghubungkan berbagai negara dan budaya melalui perdagangan, komunikasi, dan teknologi. Meskipun globalisasi membawa banyak keuntungan, seperti peningkatan perdagangan dan akses ke informasi, ada juga kekhawatiran mengenai hilangnya budaya lokal dan peningkatan kesenjangan sosial.\"\n\nInti dari teks di atas adalah ....",
  opsi_a: "Globalisasi menghubungkan negara tetapi juga mengancam budaya lokal dan menambah kesenjangan sosial.",
  opsi_b: "Globalisasi sepenuhnya positif tanpa dampak negatif.",
  opsi_c: "Kesenjangan sosial tidak dipengaruhi oleh globalisasi.",
  opsi_d: "Budaya lokal tidak terpengaruh oleh perkembangan globalisasi.",
  jawaban: "A",
  rationale: "Teks menjelaskan bahwa globalisasi membawa manfaat sekaligus dampak negatif, seperti ancaman terhadap budaya lokal dan meningkatnya kesenjangan sosial."
},
{
  id: 111,
  soal: "Rangkuman teks akademik yang baik disusun dengan cara ....",
  opsi_a: "menyalin kalimat utama setiap paragraf secara utuh",
  opsi_b: "mengambil paragraf pertama sebagai wakil seluruh teks",
  opsi_c: "memuat gagasan pokok dengan bahasa sendiri secara ringkas dan jelas",
  opsi_d: "menambahkan pendapat penulis rangkuman terhadap isi teks",
  jawaban: "C",
  rationale: "Rangkuman yang baik berisi inti atau gagasan pokok dari teks yang disampaikan kembali menggunakan bahasa sendiri secara ringkas, jelas, dan tanpa menambahkan opini pribadi."
},
{
  id: 112,
  soal: "Cermati kalimat-kalimat berikut.\n1. Menentukan cakupan-cakupan\n2. Menetapkan tujuan utama\n3. Menilai audiens (pembaca) dan konteksnya\n4. Memilih media yang sesuai\n\nUrutan kalimat-kalimat tersebut yang tepat adalah ....",
  opsi_a: "1, 2, 3, 4",
  opsi_b: "2, 1, 3, 4",
  opsi_c: "2, 3, 1, 4",
  opsi_d: "1, 3, 2, 4",
  jawaban: "B",
  rationale: "Tahapan persiapan penulisan akademik dimulai dengan menetapkan tujuan, menentukan cakupan, menilai audiens dan konteks, kemudian memilih media yang sesuai."
},
{
  id: 113,
  soal: "Apa langkah utama yang harus dilakukan mahasiswa pada tahap persiapan dalam penulisan teks akademik ....",
  opsi_a: "melakukan penelitian dan pengumpulan data",
  opsi_b: "mengedit dan memformat teks",
  opsi_c: "menyusun daftar pustaka",
  opsi_d: "menyampaikan hasil penelitian di depan kelas",
  jawaban: "A",
  rationale: "Tahap persiapan penulisan akademik mencakup penelitian awal dan pengumpulan data sebagai dasar penyusunan karya ilmiah."
},
{
  id: 114,
  soal: "Berikut yang menjadi fokus utama dalam tahap revisi penulisan teks akademik adalah ....",
  opsi_a: "mengubah gaya penulisan agar lebih menarik",
  opsi_b: "menambahkan informasi baru yang tidak relevan",
  opsi_c: "menghapus semua referensi yang tidak digunakan",
  opsi_d: "memperbaiki kesalahan tata bahasa dan ejaan",
  jawaban: "D",
  rationale: "Tahap revisi bertujuan memperbaiki kualitas tulisan, termasuk tata bahasa, ejaan, struktur kalimat, dan kejelasan isi."
},
{
  id: 115,
  soal: "Cermati kalimat berikut!\n\n\"Saya sangat suka berlari pagi-pagi, karena itu adalah waktu yang paling sejuk untuk berlari dan membuat suasana hati menjadi segar.\"\n\nKesalahan dalam teks di atas adalah ....",
  opsi_a: "kata \"pagi-pagi\" seharusnya \"pagi hari\"",
  opsi_b: "kata \"suka\" seharusnya \"senang\"",
  opsi_c: "kata \"sejuk\" seharusnya \"panas\"",
  opsi_d: "kata \"segar\" seharusnya \"kering\"",
  jawaban: "A",
  rationale: "Dalam ragam bahasa akademik, penggunaan \"pagi hari\" lebih baku daripada \"pagi-pagi\"."
},
{
  id: 116,
  soal: "Bacalah kalimat berikut ini yang perlu disunting.\n\n\"Dalam penelitian ini bertujuan untuk meneliti efek dari suhu terhadap pertumbuhan tanaman.\"\n\nPerbaikan yang tepat untuk kalimat di atas yaitu ....",
  opsi_a: "Dalam penelitian ini, bertujuan untuk meneliti efek dari suhu terhadap pertumbuhan tanaman.",
  opsi_b: "Dalam penelitian ini, tujuan adalah meneliti efek dari suhu terhadap pertumbuhan tanaman.",
  opsi_c: "Penelitian ini bertujuan meneliti efek suhu terhadap pertumbuhan tanaman.",
  opsi_d: "Penelitian ini bertujuan untuk meneliti efek dari suhu terhadap pertumbuhan tanaman.",
  jawaban: "D",
  rationale: "Kalimat awal tidak efektif karena menggunakan frasa 'Dalam penelitian ini bertujuan'. Perbaikannya adalah menjadikan 'Penelitian ini' sebagai subjek sehingga kalimat menjadi efektif."
},
{
  id: 117,
  soal: "Kalimat yang memiliki kesalahan dalam penggunaan konjungsi kecuali ....",
  opsi_a: "Penelitian ini bertujuan agar mencari hubungan antara dua variabel, dan untuk memberikan rekomendasi.",
  opsi_b: "Hasil penelitian menunjukkan bahwa ada peningkatan tetapi penurunan dalam beberapa aspek.",
  opsi_c: "Siswa harus belajar dengan tekun, tetapi mereka tidak akan lulus ujian.",
  opsi_d: "Peneliti menemukan bahwa tidak hanya siswa, sehingga juga guru yang perlu dilibatkan dalam proses belajar.",
  jawaban: "C",
  rationale: "Kalimat pada opsi C menggunakan konjungsi 'tetapi' secara tepat untuk menyatakan pertentangan. Opsi lainnya mengandung penggunaan konjungsi yang tidak tepat atau tidak efektif."
},
{
  id: 118,
  soal: "Suatu karangan berisi fakta pribadi dalam kehidupan sehari-hari yang berkenaan dengan pengetahuan maupun pengalaman (Pardede dalam Kapoe, dkk., 2022) merupakan pengertian dari teks ....",
  opsi_a: "akademik",
  opsi_b: "nonakademik",
  opsi_c: "formal",
  opsi_d: "narasi",
  jawaban: "B",
  rationale: "Teks nonakademik merupakan karangan yang berisi fakta atau pengalaman pribadi dalam kehidupan sehari-hari dengan bahasa yang lebih bebas dibandingkan teks akademik."
},
{
  id: 119,
  soal: "Pembuatan cerita pendek, puisi, ulasan restoran, resep masakan, percakapan sehari-hari, cerita lucu, teks iklan, dan blog pribadi dengan bahasa yang santai merupakan kegiatan pembuatan teks ....",
  opsi_a: "akademik",
  opsi_b: "nonakademik",
  opsi_c: "formal",
  opsi_d: "narasi",
  jawaban: "B",
  rationale: "Cerpen, puisi, blog pribadi, percakapan sehari-hari, dan teks iklan termasuk contoh teks nonakademik karena menggunakan bahasa yang lebih fleksibel dan tidak terikat kaidah ilmiah."
},
{
  id: 120,
  soal: "Teks nonakademik dikatakan bebas dan tidak terikat pada aturan baku menurut Juniarti (2019) karena ....",
  opsi_a: "teks nonakademik ditulis dengan aturan ketat yang harus dipatuhi oleh penulis",
  opsi_b: "teks nonakademik tidak memiliki aturan khusus dalam penulisan dan bersifat fleksibel",
  opsi_c: "teks nonakademik hanya boleh ditulis oleh orang yang tidak memiliki latar belakang ilmiah",
  opsi_d: "teks nonakademik selalu ditulis dalam bentuk puisi dan cerita pendek",
  jawaban: "B",
  rationale: "Teks nonakademik bersifat lebih fleksibel dan tidak terikat secara ketat pada aturan penulisan ilmiah, sehingga penulis memiliki kebebasan dalam penyampaiannya."
},
{
  id: 121,
  soal: "Salah satu ciri khas teks nonakademik adalah adanya variasi dalam genre yang digunakan. Di antara genre berikut yang termasuk dalam teks nonakademik yaitu ....",
  opsi_a: "deskripsi dan eksplanasi",
  opsi_b: "prosedur dan eksposisi",
  opsi_c: "teks opini dan teks berita",
  opsi_d: "diskusi dan analisis",
  jawaban: "C",
  rationale: "Teks opini dan teks berita termasuk genre nonakademik yang umum dijumpai dalam media massa dan digunakan untuk menyampaikan informasi maupun pendapat kepada masyarakat."
},
{
  "id": 122,
  "soal": "Perhatikan pilihan berikut!\n1. Tesis\n2. Cerpen\n3. Skripsi\n4. Berita (news)\n5. Teks opini (opinion)\n6. Teks fitur (feature)\n7. Teks iklan (advertisement)\n\nManakah yang merupakan teks non-akademik ....",
  "opsi_a": "1,2,4,5",
  "opsi_b": "2,4,5,6",
  "opsi_c": "3,5,6,7",
  "opsi_d": "1,6,7,5",
  "jawaban": "B",
  "rationale": "Teks non-akademik meliputi cerpen, berita, teks opini, dan teks fitur. Tesis dan skripsi termasuk teks akademik."
},
{
  "id": 123,
  "soal": "Teks nonakademik bersifat dialogis (bahasa yang digunakan lebih terbuka dan terkesan komunikatif) sehingga untuk mengusahakan itu maka teks nonakademik menggunakan variasi kalimat. Pendapat ini diungkapkan oleh ....",
  "opsi_a": "Rokhmansyah, dkk. dalam Siddik, dkk. (2020)",
  "opsi_b": "Jayantini, dkk. (2022)",
  "opsi_c": "Abidin, dkk. (2017)",
  "opsi_d": "Basaria (2021)",
  "jawaban": "A",
  "rationale": "Menurut Rokhmansyah dkk. yang dikutip dalam Siddik dkk. (2020), teks nonakademik bersifat dialogis dan menggunakan variasi kalimat agar lebih komunikatif."
},
{
  "id": 124,
  "soal": "Masyarakat yang gemar membaca cenderung lebih kritis dalam menyikapi suatu informasi. Literasi membaca tidak hanya meningkatkan wawasan, tetapi juga mengasah kemampuan berpikir analitis. Sayangnya, tidak semua orang menyadari pentingnya kebiasaan ini.\n\nBerdasarkan uraian tersebut, yang menjadi ciri teks nonakademik adalah ....",
  "opsi_a": "memanfaatkan nominalisasi dan sistem pengacuan",
  "opsi_b": "padat dengan informasi teknis dan istilah taksonomik",
  "opsi_c": "subjektif dan menonjolkan opini penulis",
  "opsi_d": "fokus pada deskripsi faktual dan definisi ilmiah",
  "jawaban": "C",
  "rationale": "Teks nonakademik cenderung lebih subjektif dan dapat memuat opini penulis, berbeda dengan teks akademik yang bersifat objektif dan ilmiah."
},
{
  "id": 125,
  "soal": "Perhatikan teks berikut.\n\n“Dua oknum polisi diamankan karena terlibat dalam kasus pembunuhan mayat wanita dalam tas di Kabupaten Karo, Sumatera Utara (Sumut). Saat ini, keduanya telah ditahan di penempatan khusus (patsus).”\n\nTeks tersebut merupakan bentuk teks ....",
  "opsi_a": "akademik",
  "opsi_b": "non-akademik",
  "opsi_c": "cerpen",
  "opsi_d": "argumentasi",
  "jawaban": "B",
  "rationale": "Teks tersebut merupakan teks berita yang termasuk ke dalam teks nonakademik karena menyampaikan informasi aktual kepada masyarakat."
},
{
  "id": 126,
  "soal": "Dalam era digital ini, membaca buku fisik mungkin terasa kuno bagi sebagian orang. Namun, pengalaman menyentuh halaman, mencium aroma kertas, dan merasakan berat buku di tangan adalah sensasi yang tidak bisa digantikan oleh e-book. Membaca buku fisik membawa kita ke dalam dunia yang lebih nyata dan intim.\n\nDalam analisis teks nonakademik ini, pernyataan yang paling tepat yaitu teks ini ....",
  "opsi_a": "menggambarkan perbedaan antara buku fisik dan e-book secara subjektif",
  "opsi_b": "bersifat fiksional dan tidak memuat fakta yang relevan",
  "opsi_c": "menggunakan kutipan untuk memperkuat argumen",
  "opsi_d": "menyajikan data empiris tentang kebiasaan membaca masyarakat",
  "jawaban": "A",
  "rationale": "Teks tersebut menyampaikan pendapat dan kesan penulis mengenai buku fisik dibandingkan e-book sehingga bersifat subjektif, yang merupakan ciri teks nonakademik."
},
{
  "id": 127,
  "soal": "Dalam menyusun proposal, penggunaan bahasa yang formal, lugas, dan jelas sangat penting. Tujuan dari penggunaan bahasa yang baik dalam proposal adalah untuk menyampaikan informasi secara efektif dan profesional.\n\nAlasan bahasa dalam proposal harus formal dan jelas ....",
  "opsi_a": "agar pembaca merasa kesulitan memahami isi proposal",
  "opsi_b": "supaya proposal terlihat lebih menarik bagi pembaca",
  "opsi_c": "karena bahasa formal membuat proposal tampak membingungkan",
  "opsi_d": "untuk memastikan informasi disampaikan dengan efektif dan mudah dipahami oleh pihak terkait",
  "jawaban": "D",
  "rationale": "Bahasa proposal harus formal, lugas, dan jelas agar informasi dapat dipahami dengan baik serta memberikan kesan profesional kepada pihak yang membaca."
},
{
  "id": 128,
  "soal": "Dokumen tertulis yang digunakan untuk mengajukan ide, proyek, atau rencana kepada pihak lain, biasanya dengan tujuan mendapatkan persetujuan, dukungan, atau pembiayaan merupakan ....",
  "opsi_a": "makalah",
  "opsi_b": "proposal",
  "opsi_c": "skripsi",
  "opsi_d": "resume",
  "jawaban": "B",
  "rationale": "Proposal adalah dokumen yang disusun untuk mengajukan suatu ide, rencana, atau proyek kepada pihak lain agar memperoleh persetujuan, dukungan, atau pembiayaan."
},
{
  "id": 129,
  "soal": "Pernyataan berikut ini yang bukan termasuk tujuan dari penulisan proposal menurut Soejoto dkk. (2017), yaitu ....",
  "opsi_a": "mendapatkan pembiayaan",
  "opsi_b": "mendapatkan izin atau lisensi",
  "opsi_c": "mendapatkan umpan balik sebelum implementasi",
  "opsi_d": "menjelaskan hasil penelitian yang telah selesai",
  "jawaban": "D",
  "rationale": "Proposal disusun sebelum suatu kegiatan atau penelitian dilaksanakan, sehingga bukan bertujuan menjelaskan hasil penelitian yang telah selesai."
},
{
  "id": 130,
  "soal": "Proposal adalah dokumen tertulis yang digunakan untuk mengajukan ide, proyek, atau rencana kepada pihak lain. Begitu juga dengan proposal penelitian merupakan rancangan penelitian yang akan diajukan pada pihak terkait. Jika penelitian tersebut sudah selesai dilakukan, paparan hasil dan pembahasan dipaparkan pada pengembangan bagian ....",
  "opsi_a": "awal",
  "opsi_b": "pendahuluan",
  "opsi_c": "isi",
  "opsi_d": "penutup",
  "jawaban": "C",
  "rationale": "Hasil dan pembahasan penelitian disajikan pada bagian isi karya ilmiah setelah penelitian selesai dilakukan."
},
{
  "id": 131,
  "soal": "Berikut ini unsur-unsur yang terdapat pada bagian pendahuluan ialah ....",
  "opsi_a": "Latar Belakang, Rumusan Masalah, Tujuan, Asumsi, Tinjauan Pustaka, dan Metode",
  "opsi_b": "Halaman sampul, Daftar Isi, Daftar Istilah, dan Ucapan Terima Kasih",
  "opsi_c": "Latar Belakang, Rumusan Masalah, Daftar Isi, Daftar Tabel, dan Daftar Istilah",
  "opsi_d": "Kesimpulan, Saran, dan Daftar Pustaka",
  "jawaban": "A",
  "rationale": "Bagian pendahuluan proposal umumnya memuat latar belakang, rumusan masalah, tujuan, asumsi, tinjauan pustaka, dan metode penelitian."
},
{
  "id": 132,
  "soal": "Salah satu unsur pengembangan bagian pendahuluan dalam proposal adalah rumusan masalah. Rumusan masalah merupakan fokus dari penajaman latar belakang yang berupa pernyataan ataupun pertanyaan yang mengarahkan peneliti pada kajian yang akan diteliti.\n\nRumusan masalah dalam proposal sebaiknya disusun dalam bentuk ....",
  "opsi_a": "uraian rumusan masalah dapat berupa pernyataan atau pertanyaan",
  "opsi_b": "kalimat pernyataan yang panjang dan membingungkan",
  "opsi_c": "daftar pertanyaan yang tidak terkait dengan topik",
  "opsi_d": "penjelasan singkat tanpa penekanan pada masalah utama",
  "jawaban": "A",
  "rationale": "Rumusan masalah dalam proposal disusun dalam bentuk pernyataan atau pertanyaan yang jelas, terarah, dan sesuai dengan fokus penelitian."
},
{
  "id": 133,
  "soal": "Menulis proposal yang efektif memerlukan persiapan yang matang agar tujuan penelitian dapat disampaikan dengan jelas. Untuk memulai membuat proposal pada tahap persiapan, berikut hal yang harus dilakukan, kecuali ....",
  "opsi_a": "membuat draf proposal",
  "opsi_b": "mengamati permasalahan sosial atau fenomena yang ada di sekitar kehidupan",
  "opsi_c": "mendiskusikan topik yang akan dibuat",
  "opsi_d": "mempertimbangkan teori dan metode penelitiannya",
  "jawaban": "A",
  "rationale": "Membuat draf proposal dilakukan setelah tahap persiapan. Tahap persiapan meliputi mengamati masalah, mendiskusikan topik, serta mempertimbangkan teori dan metode penelitian."
},
{
  "id": 134,
  "soal": "Kegiatan mengumpulkan semua informasi yang relevan baik mencakup data, fakta, statistik, dan referensi yang mendukung argumen tulisan pada penelitian merupakan langkah ....",
  "opsi_a": "persiapan",
  "opsi_b": "pengumpulan bahan",
  "opsi_c": "penyusunan draf",
  "opsi_d": "revisi",
  "jawaban": "B",
  "rationale": "Pengumpulan bahan merupakan tahap menghimpun data, fakta, statistik, dan referensi yang relevan sebagai dasar penyusunan proposal atau karya ilmiah."
},
{
  "id": 135,
  "soal": "Menyusun proposal memerlukan beberapa langkah yang harus diikuti secara sistematis untuk memastikan bahwa semua elemen penting tercakup. Salah satu langkah akhir dalam menyusun proposal penelitian yang akan dilakukan, yakni melakukan bimbingan dan revisi. Hal yang diperoleh dalam melakukan bimbingan di antaranya, kecuali ....",
  "opsi_a": "negosiasi diterimanya proposal",
  "opsi_b": "panduan dan arahan mengenai menyusun proposal yang baik",
  "opsi_c": "peningkatan kualitas proposal",
  "opsi_d": "optimalisasi isi kelemahan dalam proposal",
  "jawaban": "A",
  "rationale": "Bimbingan bertujuan memperoleh arahan, memperbaiki kelemahan, dan meningkatkan kualitas proposal, bukan untuk melakukan negosiasi agar proposal diterima."
},
{
  "id": 136,
  "soal": "Bagian latar belakang dalam sebuah proposal tertulis sebagai berikut: \"Proyek ini diusulkan karena penting. Kami ingin melakukan sesuatu yang hebat untuk masyarakat.\"\n\nKesalahan dalam bagian latar belakang ini yaitu latar belakang ....",
  "opsi_a": "sudah sangat lengkap dan informatif",
  "opsi_b": "terlalu umum dan tidak menjelaskan alasan atau masalah yang mendasari proyek",
  "opsi_c": "menggunakan bahasa yang terlalu formal",
  "opsi_d": "menyertakan terlalu banyak data pendukung",
  "jawaban": "B",
  "rationale": "Latar belakang yang baik harus menjelaskan masalah, alasan, dan urgensi penelitian atau proyek. Pernyataan tersebut terlalu umum sehingga belum memberikan dasar yang jelas."
},
{
  "id": 137,
  "soal": "Kesalahan yang sering terjadi pada bagian latar belakang proposal adalah uraian terlalu umum, bersifat pribadi, dan belum menunjukkan alasan ilmiah pentingnya penelitian. Perbaikan yang paling tepat adalah ....",
  "opsi_a": "menambahkan pengalaman pribadi penulis agar latar belakang terlihat lebih menarik",
  "opsi_b": "menyusun latar belakang secara argumentatif dengan memuat masalah, alasan pentingnya penelitian, dan informasi pendukung",
  "opsi_c": "memindahkan seluruh isi latar belakang ke bagian rumusan masalah agar proposal lebih singkat",
  "opsi_d": "mengurangi penjelasan masalah agar pembaca langsung menuju metode penelitian",
  "jawaban": "B",
  "rationale": "Latar belakang proposal sebaiknya disusun secara argumentatif dengan menjelaskan masalah, urgensi penelitian, serta didukung informasi yang relevan agar menjadi dasar yang kuat bagi penelitian."
},
{
  "id": 138,
  "soal": "Dalam bagian metode pelaksanaan proposal tertulis: \"Kami akan melaksanakan proyek ini secepat mungkin, dengan cara terbaik yang bisa kami pikirkan.\"\n\nKesalahan dalam pernyataan ini yaitu metode pelaksanaan ....",
  "opsi_a": "sangat terperinci dan mudah dipahami",
  "opsi_b": "terlalu samar dan tidak memberikan langkah-langkah konkret",
  "opsi_c": "memberikan jadwal waktu yang rinci",
  "opsi_d": "menjelaskan secara spesifik alat yang akan digunakan",
  "jawaban": "B",
  "rationale": "Metode pelaksanaan harus menjelaskan tahapan atau langkah kerja secara rinci dan sistematis. Pernyataan tersebut masih terlalu umum sehingga tidak memberikan langkah-langkah yang konkret."
},
{
  "id": 139,
  "soal": "Perbedaan utama dalam proses penyusunan antara artikel ilmiah murni dan artikel ilmiah populer ialah ....",
  "opsi_a": "artikel ilmiah murni tidak memerlukan penelitian",
  "opsi_b": "artikel ilmiah populer selalu berdasarkan penelitian mendalam",
  "opsi_c": "artikel ilmiah murni melalui penelitian intensif",
  "opsi_d": "tidak ada perbedaan signifikan dalam proses penyusunan",
  "jawaban": "C",
  "rationale": "Artikel ilmiah murni disusun berdasarkan penelitian yang intensif dan mengikuti metode ilmiah, sedangkan artikel ilmiah populer ditulis dengan bahasa yang lebih mudah dipahami oleh masyarakat umum."
},
{
  "id": 140,
  "soal": "Artikel tidak perlu melalui penelitian, tetapi dapat melalui penulisan gagasan belaka yang didukung teori yang relevan, disebut ....",
  "opsi_a": "artikel ilmiah murni",
  "opsi_b": "esai",
  "opsi_c": "artikel ilmiah populer",
  "opsi_d": "makalah",
  "jawaban": "C",
  "rationale": "Artikel ilmiah populer tidak selalu didasarkan pada penelitian langsung. Artikel ini dapat berupa gagasan atau opini yang didukung oleh teori dan referensi yang relevan."
},
{
  "id": 141,
  "soal": "Artikel populer sering kali menekankan aspek menarik dari suatu informasi dan menggunakan gaya penulisan yang memikat pembaca. Di sisi lain, artikel ilmiah menggunakan gaya penulisan yang objektif dan menekankan keakuratan.\n\nArtikel populer biasanya ditulis dengan tujuan ....",
  "opsi_a": "menyampaikan hasil penelitian yang sangat teknis",
  "opsi_b": "mendiskusikan topik dengan analisis statistik mendalam",
  "opsi_c": "menghibur atau memberikan informasi umum secara menarik",
  "opsi_d": "memberikan kontribusi akademik dengan metodologi ketat",
  "jawaban": "C",
  "rationale": "Artikel populer bertujuan menyampaikan informasi kepada masyarakat umum dengan bahasa yang menarik, mudah dipahami, dan terkadang bersifat menghibur."
},
{
  "id": 142,
  "soal": "Kriteria artikel ilmiah yang baik adalah memiliki struktur yang jelas. Struktur yang umum digunakan dalam artikel ilmiah adalah ....",
  "opsi_a": "pendahuluan, isi, dan kesimpulan",
  "opsi_b": "pendahuluan, pokok pembahasan, dan penutup",
  "opsi_c": "latar belakang, analisis, dan rekomendasi",
  "opsi_d": "abstrak, diskusi, dan referensi",
  "jawaban": "A",
  "rationale": "Struktur umum artikel ilmiah terdiri atas pendahuluan, isi (pembahasan), dan kesimpulan. Bagian lain seperti abstrak dan daftar pustaka dapat ditambahkan sesuai format penulisan."
},
{
  "id": 143,
  "soal": "Urutan langkah-langkah menulis artikel ilmiah yang benar adalah ....",
  "opsi_a": "persiapan, mengumpulkan bahan, membuat draf, menyunting, dan mempublikasikan",
  "opsi_b": "pendahuluan, persiapan, mengumpulkan bahan, membuat draf, menyunting, dan mempublikasikan",
  "opsi_c": "membuat draf, persiapan, mengumpulkan bahan, menyunting, dan mempublikasikan",
  "opsi_d": "membuat draf, menyunting, persiapan, mengumpulkan bahan, dan publikasi",
  "jawaban": "A",
  "rationale": "Tahapan penulisan artikel ilmiah dimulai dari persiapan, dilanjutkan dengan pengumpulan bahan, penyusunan draf, penyuntingan, dan diakhiri dengan publikasi."
},
{
  "id": 144,
  "soal": "Penggunaan bahasa dalam artikel ilmiah harus mengikuti kaidah bahasa tulis baku yaitu ....",
  "opsi_a": "agar lebih menarik bagi pembaca",
  "opsi_b": "untuk memastikan kesesuaian makna dan kejelasan",
  "opsi_c": "supaya dapat menghemat jumlah kata",
  "opsi_d": "untuk memperlihatkan kreativitas penulis",
  "jawaban": "B",
  "rationale": "Bahasa dalam artikel ilmiah harus menggunakan kaidah bahasa baku agar makna yang disampaikan jelas, tepat, dan tidak menimbulkan penafsiran ganda."
},
{
  "id": 145,
  "soal": "Dalam dunia akademis, artikel ilmiah diklasifikasikan menjadi beberapa jenis, salah satunya adalah artikel hasil penelitian. Artikel ini berisi laporan lengkap tentang hasil penelitian yang dilakukan oleh penulis.\n\nArtikel hasil penelitian biasanya memuat, kecuali ....",
  "opsi_a": "judul artikel",
  "opsi_b": "opini pribadi tanpa data pendukung",
  "opsi_c": "nama peneliti",
  "opsi_d": "abstrak dan kata kunci",
  "jawaban": "B",
  "rationale": "Artikel hasil penelitian harus didasarkan pada data dan fakta hasil penelitian, bukan opini pribadi yang tidak didukung oleh data."
},
{
  "id": 148,
  "soal": "Setelah menentukan topik, langkah berikutnya dalam menulis artikel ilmiah adalah melakukan studi literatur. Studi literatur membantu penulis memahami konteks penelitian, menemukan celah penelitian, dan membangun dasar teori.\n\nTujuan utama dari melakukan studi literatur dalam persiapan menulis artikel ilmiah untuk ....",
  "opsi_a": "memahami penelitian sebelumnya dan menemukan celah penelitian",
  "opsi_b": "mengisi artikel dengan banyak kutipan tanpa tujuan",
  "opsi_c": "membaca artikel tanpa mencatat informasi penting",
  "opsi_d": "menyalin langsung dari sumber tanpa analisis",
  "jawaban": "A",
  "rationale": "Studi literatur bertujuan memahami penelitian terdahulu, menemukan celah penelitian, serta membangun landasan teori yang kuat sebagai dasar penulisan artikel ilmiah."
},
{
  "id": 149,
  "soal": "Berikut yang menjadi fokus utama dalam tahap menyunting artikel ilmiah yaitu ....",
  "opsi_a": "menentukan referensi dan sumber",
  "opsi_b": "mengubah dan merevisi isi draf",
  "opsi_c": "memperbaiki aspek kebahasaan dan tata tulis",
  "opsi_d": "mempublikasikan hasil tulisan",
  "jawaban": "C",
  "rationale": "Tahap menyunting berfokus pada perbaikan aspek kebahasaan, ejaan, tata tulis, dan kesalahan teknis agar artikel ilmiah menjadi lebih jelas, baku, dan siap dipublikasikan."
},
{
  "id": 150,
  "soal": "Kegiatan memperbaiki tulisan yang terfokus pada perbaikan aspek kebahasaan agar mempermudah para pembaca merupakan kegiatan ....",
  "opsi_a": "menyunting",
  "opsi_b": "menyusun draf",
  "opsi_c": "mengkritisi",
  "opsi_d": "menyadur",
  "jawaban": "A",
  "rationale": "Menyunting adalah kegiatan memperbaiki tulisan, terutama pada aspek kebahasaan, ejaan, tata tulis, dan kejelasan isi agar lebih mudah dipahami oleh pembaca."
},

];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};