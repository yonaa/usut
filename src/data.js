/* Satu pustaka data untuk seluruh platform. Semua perusahaan, orang, alamat, dan nomor di sini rekaan.
   pemasok, karyawan, pembelian > catatan per sumber > tanda (dihitung di mesin.js) > kasus > laporan > keputusan */
const DAY = 864e5, NOW = Date.now();
const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
const idx = (A, k = 'id') => Object.assign(Object.create(null), Object.fromEntries(A.map(x => [x[k], x])));
const CO = 'pangan Pangan Surabaya|sawit Sawit Pekanbaru|ikan Perikanan Makassar|energi Energi Balikpapan|tambang Tambang Samarinda|surya Surya Denpasar|properti Properti Jakarta|konstruksi Konstruksi Semarang|hotel Hotel Yogyakarta|logistik Logistik Bekasi|pelayaran Pelayaran Surabaya|gudang Gudang Cikarang|finansial Finansial Jakarta|asuransi Asuransi Jakarta|modal Modal Jakarta|retail Retail Tangerang|kosmetik Kosmetik Bandung|boga Boga Bandung|medika Medika Jakarta|farma Farma Bogor|lab Lab Surabaya|kemasan Kemasan Karawang|semen Semen Tuban|baja Baja Cilegon|otomotif Otomotif Karawang|digital Digital Jakarta|telekom Telekom Bandung'.split('|').map(s => { const [id, n, city] = s.split(' '); return { id, n, city }; }), co = idx(CO);
const PERAN = { analis: 'Pemeriksa', unit: 'Unit usaha', pimpinan: 'Pimpinan', pengelola: 'Pengelola sistem' };
const ORG = [['ratna', 'Ratna Dewi', 'Kepala audit internal', 'analis', ''], ['alya', 'Alya Rahman', 'Pemeriksa pemasok', 'analis', ''], ['bima', 'Bima Prasetyo', 'Pemeriksa pembayaran', 'analis', ''], ['maya', 'Maya Kartika', 'Direktur pengadaan grup', 'pimpinan', ''], ['hendra', 'Hendra Wijaya', 'Direktur risiko grup', 'pimpinan', ''], ['nanda', 'Nanda Putri', 'Pengadaan Boga', 'unit', 'boga'], ['dimas', 'Dimas Saputra', 'Operasi Logistik', 'unit', 'logistik'], ['yoga', 'Yoga Permana', 'Operasi Retail', 'unit', 'retail'], ['indra', 'Indra Kusuma', 'Pengelola sistem', 'pengelola', '']].map(([id, n, job, role, c]) => ({ id, n, job, role, c })), org = idx(ORG);
// urutan hak: analis, unit, pimpinan, pengelola
const HAK = [['kasus', 'Membuat kasus', [1, 1, 1, 0]], ['cari', 'Mencari dan menyimpan bukti', [1, 0, 0, 0]], ['nilai', 'Menilai tanda dan menyusun laporan', [1, 0, 0, 0]], ['rahasia', 'Membuka kasus terbatas', [1, 0, 1, 0]], ['buka', 'Melihat nomor rekening lengkap', [1, 0, 0, 0]], ['putus', 'Mengambil keputusan', [0, 0, 1, 0]], ['atur', 'Mengatur sumber, paket, dan batas', [0, 0, 0, 1]], ['audit', 'Membaca jejak audit', [1, 0, 1, 1]]];

/* sumber: id, nama, asal, kepercayaan 1-5, biaya per pencarian (rupiah), keadaan, dicek berapa jam lalu, isinya */
const SUMBER = [['akta', 'Akta perusahaan', 'luar', 5, 25000, 'ok', 2, 'Pendirian, alamat, direktur, dan pemilik'], ['pajak', 'Status pajak', 'luar', 5, 5000, 'ok', 3, 'Apakah nomor pajaknya masih aktif'], ['izin', 'Izin usaha', 'luar', 5, 5000, 'ok', 1, 'Jenis izin dan masa berlakunya'], ['perkara', 'Putusan pengadilan', 'luar', 5, 15000, 'lambat', 5, 'Perkara utang, kontrak, dan pailit'], ['berita', 'Berita', 'luar', 3, 2000, 'ok', 1, 'Pemberitaan media tentang perusahaan'], ['master', 'Data induk pemasok', 'dalam', 4, 0, 'ok', 1, 'Rekening, kontak, dan tanggal terdaftar'], ['beli', 'Sistem pembelian', 'dalam', 5, 0, 'ok', 1, 'Pesanan pembelian 12 bulan terakhir'], ['bayar', 'Sistem pembayaran', 'dalam', 5, 0, 'ok', 1, 'Faktur dan tanggal bayarnya'], ['kunjungan', 'Kunjungan lapangan', 'dalam', 4, 0, 'ok', 20, 'Foto dan catatan petugas'], ['armada', 'Data kendaraan', 'dalam', 4, 0, 'ok', 6, 'Pelat nomor yang didaftarkan pemasok'], ['karyawan', 'Data karyawan', 'dalam', 5, 0, 'ok', 4, 'Hanya alamat dan rekening gaji, untuk mencocokkan'], ['hitam', 'Daftar hitam grup', 'dalam', 5, 0, 'ok', 8, 'Pemasok yang pernah dihentikan'], ['aduan', 'Saluran aduan', 'dalam', 2, 0, 'ok', 2, 'Laporan karyawan dan pemasok, belum tentu benar']].map(([id, n, asal, tr, rp, st, jam, d]) => ({ id, n, asal, tr, rp, st, jam, d })), sb = idx(SUMBER);

/* paket pencarian: sumber mana yang dibuka sekaligus */
const PAKET = [['profil', 'Profil pemasok', 'Apakah perusahaannya nyata, berizin, dan bersih?', 3, 'aktif', 'akta pajak izin perkara berita master beli hitam kunjungan'], ['pemilik', 'Pemilik dan rekening', 'Siapa di belakangnya, dan uangnya ke mana?', 2, 'aktif', 'akta master bayar hitam kunjungan aduan'], ['belanja', 'Pembelian dan faktur', 'Apakah pesanan dan pembayarannya wajar?', 4, 'aktif', 'beli bayar master aduan'], ['kepentingan', 'Benturan kepentingan', 'Apakah ada hubungan dengan karyawan kita?', 2, 'aktif', 'akta master karyawan beli aduan'], ['kendaraan', 'Kendaraan pemasok', 'Apakah kendaraannya benar milik pemasok itu?', 1, 'aktif', 'armada akta bayar kunjungan'], ['lengkap', 'Semua sumber', 'Untuk melengkapi sumber yang belum dibuka', 1, 'aktif', SUMBER.map(s => s.id).join(' ')], ['jejak', 'Perkara dan berita', 'Apa yang pernah ditulis tentang mereka?', 1, 'draf', 'perkara berita hitam'], ['profil1', 'Profil pemasok (lama)', 'Diganti versi 3 karena belum memeriksa daftar hitam', 1, 'berhenti', 'akta pajak izin']].map(([id, n, d, v, st, src]) => ({ id, n, d, v, st, src: src.split(' ') }));

/* pemasok: id | nama | bidang | kota | direktur | pemilik | umur (bulan) | sisa izin (hari) | melayani | rata-rata pesanan (juta) */
const PEMASOK = `arunika|Arunika Kemas|Kemasan|Bekasi|Tomi Hartawan|Lukas Hartawan|38|210|boga kosmetik|180
padma|Padma Kemas|Kemasan|Bekasi|Sinta Maheswari|Rudi Maheswari|14|160|boga|150
sagara|Sagara Resin|Bahan baku plastik|Gresik|Wahyu Santika|Wahyu Santika|96|340|kemasan|420
sagarindo|Sagara Resindo|Bahan kimia|Medan|Bonar Sihite|Bonar Sihite|70|120|semen|260
timurjaya|Timur Jaya Distribusi|Distribusi|Makassar|Andi Baso|Andi Baso|128|400|retail pangan|310
galian|Galian Rapi|Galian jalan|Semarang|Kuncoro Adi|Kuncoro Adi|52|190|konstruksi telekom|210
koldi|Koldi Angkut|Truk pendingin|Bekasi|Fendi Gunarso|Fendi Gunarso|61|220|logistik ikan|140
lintas|Lintas Muatan|Truk barang|Cikarang|Darma Yudha|Darma Yudha|47|250|gudang logistik|165
pomkarsa|Pom Karsa|Bahan bakar|Bekasi|Heri Karsa|Heri Karsa|150|500|logistik|75
gajian|Gajian Lancar|Aplikasi gaji|Jakarta|Nadya Kirana|Rizal Kirana|33|290|digital hotel|60
awan|Awan Teduh|Server|Jakarta|Galih Pramudya|Galih Pramudya|72|330|digital telekom|240
nara|Klinik Nara|Layanan kesehatan|Bandung|Dewi Nararya|Dewi Nararya|110|280|medika|130
niagatex|Cahaya Niaga Tekstil|Seragam|Tangerang|Lilis Andriani|Lilis Andriani|29|170|retail hotel|85
bintang|Bintang Utama Solar|Bahan bakar|Samarinda|Yusran Effendi|Yusran Effendi|4|230|tambang|600
mitrakarsa|Mitra Prima Karsa|Jasa kebersihan|Jakarta|Suryo Adinata|Suryo Adinata|66|300|properti hotel|70
alkes|Sehat Alkes Nusa|Alat kesehatan|Jakarta|Ferdian Lukman|Ferdian Lukman|84|-41|medika lab|275
tirta|Tirta Bening Abadi|Air minum|Bogor|Joko Priyambodo|Joko Priyambodo|90|60|farma|45
galon|Sumber Galon Segar|Air minum|Bogor|Joko Priyambodo|Mira Priyambodo|9|310|farma boga|65
bajatimur|Baja Perkasa Timur|Besi beton|Surabaya|Hartono Wibisana|Hartono Wibisana|142|180|konstruksi semen|700
kabel|Kabel Nusa Lestari|Kabel|Bandung|Ryan Suhendra|Ryan Suhendra|77|260|telekom energi|330
palet|Palet Kayu Jati|Palet kayu|Karawang|Slamet Riyono|Slamet Riyono|58|205|gudang kemasan|55
label|Label Cetak Prima|Label dan cetak|Bogor|Vina Oktavia|Vina Oktavia|49|275|farma kosmetik|48
aroma|Aroma Rasa Kita|Perisa makanan|Bandung|Tantri Lestari|Tantri Lestari|63|310|boga pangan|120
gandum|Gandum Makmur Raya|Tepung|Surabaya|Edwin Halim|Edwin Halim|155|420|pangan boga|520
esbatu|Es Kristal Bahari|Es balok|Makassar|Syamsul Rijal|Syamsul Rijal|41|140|ikan|35
jaring|Jaring Laut Timur|Alat tangkap|Makassar|Ramli Tahir|Ramli Tahir|88|230|ikan|62
pupuk|Pupuk Subur Tani|Pupuk|Pekanbaru|Zulkifli Harun|Zulkifli Harun|102|350|sawit|480
bibit|Bibit Unggul Riau|Bibit sawit|Pekanbaru|Fitri Ramadhani|Fitri Ramadhani|57|180|sawit|155
panel|Panel Surya Dewata|Panel surya|Denpasar|Made Wirya|Made Wirya|36|270|surya|650
inverter|Daya Balik Elektrik|Inverter|Surabaya|Kevin Tanaya|Kevin Tanaya|44|225|surya energi|290
linen|Linen Hotel Asri|Linen|Yogyakarta|Sri Wahyuni|Sri Wahyuni|69|315|hotel medika|80
taman|Taman Hijau Kota|Perawatan taman|Jakarta|Agus Salim Putra|Agus Salim Putra|53|240|properti|40
lift|Lift Aman Sentosa|Perawatan lift|Jakarta|Benny Kurniadi|Benny Kurniadi|118|365|properti hotel|110
kapal|Galangan Mitra Samudra|Perbaikan kapal|Surabaya|Teguh Santoso Adi|Teguh Santoso Adi|133|290|pelayaran|820
cat|Cat Kapal Biru|Cat dan pelapis|Surabaya|Melati Anggraeni|Melati Anggraeni|74|205|pelayaran otomotif|140
survei|Survei Klaim Cermat|Survei klaim|Jakarta|Dodi Firmansah|Dodi Firmansah|46|195|asuransi|55
cetakkartu|Kartu Aman Cetak|Cetak kartu|Jakarta|Irene Halimah|Irene Halimah|81|330|finansial|125
riset|Riset Pasar Tajam|Riset pasar|Jakarta|Bagas Wicaksana|Bagas Wicaksana|39|260|modal kosmetik|150
rakit|Rak Toko Kokoh|Rak toko|Tangerang|Ujang Supardi|Ujang Supardi|65|215|retail|115
kasir|Kasir Pintar Jaya|Mesin kasir|Jakarta|Olivia Tanuwijaya|Olivia Tanuwijaya|50|300|retail boga|205
reagen|Reagen Uji Prima|Bahan uji|Surabaya|Bayu Krisnanda|Bayu Krisnanda|92|345|lab farma|190
batubata|Klinker Batu Utara|Bahan semen|Tuban|Sugeng Harjono|Sugeng Harjono|121|280|semen|560
skrap|Skrap Logam Jaya|Besi bekas|Cilegon|Mulyadi Saputro|Mulyadi Saputro|43|130|baja|390
suku|Suku Cadang Andal|Suku cadang|Karawang|Reza Mahardika|Reza Mahardika|87|265|otomotif logistik|230
menara|Menara Sinyal Kita|Perawatan menara|Bandung|Taufik Hidayanto|Taufik Hidayanto|59|235|telekom|270
pengaman|Jaga Aman Bersama|Jasa keamanan|Jakarta|Sutrisno Hadi|Sutrisno Hadi|104|320|properti gudang tambang|160
katering|Dapur Tambang Lezat|Katering|Samarinda|Nur Aini Latif|Nur Aini Latif|48|150|tambang energi|175
alatberat|Sewa Alat Borneo|Alat berat|Balikpapan|Gusti Rahmadi|Gusti Rahmadi|79|255|tambang energi|610`.split('\n').map(s => { const [id, n, b, kota, dir, pem, bln, izin, c, avg] = s.split('|'); return { id, n, b, kota, dir, pem, bln: +bln, izin: +izin, c: c.split(' '), avg: +avg }; }), pm = idx(PEMASOK);
const JALAN = ['Jalan Kenanga', 'Jalan Cempaka', 'Jalan Flamboyan', 'Jalan Merpati', 'Jalan Rajawali', 'Jalan Anggrek', 'Jalan Bougenvil', 'Jalan Kutilang'], BANK = ['Bank Lestari', 'Bank Samudra Raya', 'Bank Karya Rakyat', 'Bank Teluk Biru'];
PEMASOK.forEach((v, i) => { const h = hash(v.id); v.al = `${JALAN[h % 8]} ${11 + i * 3}, ${v.kota}`; v.rek = String(10 + i) + String(h).padStart(10, '4').slice(-8); v.bank = BANK[h % 4]; v.an = v.n; v.plat = []; v.pajak = 'Aktif'; });
// pola yang sengaja ditanam, supaya ada yang bisa ditemukan
Object.assign(pm.arunika, { al: 'Ruko Melati 12, Bekasi', rek: '7120934471', bank: 'Bank Lestari' }); Object.assign(pm.padma, { al: 'Ruko Melati 12, Bekasi', rek: '7120934471', bank: 'Bank Lestari' });
Object.assign(pm.mitrakarsa, { an: 'Suryo Adinata' }); pm.niagatex.al = 'Jalan Dahlia 27, Tangerang'; pm.tirta.pajak = 'Tidak aktif';
pm.koldi.plat = ['B 9041 KXD', 'B 9112 KXD', 'B 9207 KXE']; pm.lintas.plat = ['B 9550 LMT', 'B 9041 KXD', 'B 9558 LMT']; pm.suku.plat = ['T 8120 SCA']; pm.alatberat.plat = ['KT 8877 SB', 'KT 8879 SB'];

/* karyawan yang ikut memilih atau membayar pemasok. Hanya untuk mencocokkan alamat dan rekening */
const KARYAWAN = [['Staf pembelian Retail', 'retail', 'Jalan Dahlia 27, Tangerang'], ...CO.flatMap((c, i) => [['Manajer pengadaan ' + c.n, c.id, `${JALAN[(i * 3) % 8]} ${201 + i * 2}, ${c.city}`], ['Staf pembayaran ' + c.n, c.id, `${JALAN[(i * 5 + 2) % 8]} ${302 + i * 2}, ${c.city}`]])].map(([n, c, al], i) => ({ id: 'kr' + i, n, c, al, rek: '88' + String(hash(n)).padStart(10, '3').slice(-8) }));

/* pembelian 12 bulan: dibuat dari pola tiap pemasok, selalu sama setiap kali dibuka */
const BELI = []; let noP = 4100;
const pesan = (v, c, h, jt, x = {}) => { const no = 'PO-' + noP++; BELI.push({ no, v, c, h, jt, inv: x.inv || 'F-' + no.slice(3) + '/' + v.slice(0, 3).toUpperCase(), brg: x.brg || pm[v].b, ganda: !!x.ganda, byr: x.byr ?? (h > 32 ? h - 30 : null) }); };
PEMASOK.forEach(v => v.c.forEach(c => { const h = hash(v.id + c), n = 4 + h % 5, maks = Math.min(350, v.bln * 30 - 20); for (let i = 0; i < n; i++) { const r = hash(v.id + c + i); let jt = Math.round(v.avg * (.7 + r % 61 / 100)); if (jt >= 84 && jt < 100) jt = 101 + r % 9; pesan(v.id, c, Math.max(3, Math.round(maks - i * maks / n - r % 9)), jt); } }));
[[24, 98, 'Galian ruas Mijen tahap 1'], [21, 97, 'Galian ruas Mijen tahap 2'], [17, 99, 'Galian ruas Mijen tahap 3'], [12, 96, 'Galian ruas Mijen tahap 4'], [8, 98, 'Galian ruas Mijen tahap 5'], [5, 95, 'Galian ruas Mijen tahap 6']].forEach(([h, jt, brg]) => pesan('galian', 'konstruksi', h, jt, { brg }));
pesan('koldi', 'logistik', 74, 152, { inv: 'F-0877/KOL', byr: 48, brg: 'Sewa truk pendingin, Oktober' }); pesan('koldi', 'logistik', 70, 152, { inv: 'F-0877/KOL', byr: 41, brg: 'Sewa truk pendingin, Oktober', ganda: true });
pesan('bintang', 'tambang', 6, 2400, { brg: 'Solar industri, kontrak tiga bulan' });

/* perkara, daftar hitam, berita, kunjungan, aduan: ditulis satu per satu */
const PERKARA = [['bajatimur', 'Penundaan pembayaran utang', 'Berjalan', 35, 'Diajukan dua pemasok bahan baku. Sidang berikutnya bulan depan.'], ['sagarindo', 'Gugatan mutu barang', 'Berjalan', 60, 'Digugat pembeli karena bahan tidak sesuai spesifikasi.'], ['alatberat', 'Sengketa sewa alat', 'Selesai, damai', 400, 'Kedua pihak sepakat di luar sidang.'], ['kapal', 'Klaim asuransi dok', 'Selesai, menang', 620, 'Klaim dikabulkan seluruhnya.'], ['kabel', 'Tagihan pemasok', 'Selesai, lunas', 510, 'Utang dilunasi sebelum putusan.']];
const HITAM = [['tirta', 210, 'Mutu air tiga kali tidak lolos uji di Farma. Dihentikan komite pengadaan.']];
const BERITA = [['bajatimur', 'Dua pemasok menagih Baja Perkasa Timur lewat pengadilan', 34], ['sagarindo', 'Pembeli menggugat Sagara Resindo soal mutu bahan', 58], ['timurjaya', 'Timur Jaya Distribusi membuka gudang ketiga di Makassar', 90], ['panel', 'Panel Surya Dewata memasok 40 sekolah di Bali', 120], ['nara', 'Klinik Nara menambah dua cabang di Jawa Barat', 75], ['bintang', 'Perusahaan solar baru di Samarinda langsung memenangkan kontrak besar', 5], ['awan', 'Awan Teduh pulih setelah gangguan enam jam', 44], ['kapal', 'Galangan Mitra Samudra meluncurkan dok apung', 160], ['gandum', 'Harga tepung naik, Gandum Makmur Raya menahan harga kontrak', 25], ['pupuk', 'Pupuk Subur Tani menambah kapasitas pabrik', 140]];
const KUNJUNGAN = [['arunika', 6, 'Satu kantor dengan dua papan nama. Petugas penerima tamunya sama.'], ['padma', 6, 'Satu kantor dengan dua papan nama. Petugas penerima tamunya sama.'], ['bintang', 4, 'Kantor sewaan, dua orang pegawai. Tangki penyimpanan milik pihak lain.'], ['timurjaya', 18, 'Tiga gudang aktif, stok sesuai catatan.'], ['galian', 9, 'Pekerjaan enam tahap ternyata satu ruas jalan yang sama.'], ['niagatex', 22, 'Alamatnya rumah tinggal. Tidak ada mesin jahit.'], ['alkes', 15, 'Gudang rapi. Permohonan perpanjangan izin sudah dimasukkan.'], ['koldi', 30, 'Sembilan truk di garasi, dua sedang diperbaiki.'], ['lintas', 28, 'Pelat B 9041 KXD tidak ada di garasi.'], ['bajatimur', 11, 'Pabrik berjalan satu giliran kerja dari biasanya tiga.'], ['galon', 13, 'Mesin dan bangunannya sama dengan Tirta Bening Abadi.'], ['mitrakarsa', 26, 'Kantor aktif, 60 petugas kebersihan terdaftar.'], ['panel', 50, 'Gudang dan bengkel perakitan sesuai dokumen.'], ['nara', 40, 'Tiga cabang dikunjungi, semuanya beroperasi.'], ['sagara', 33, 'Pabrik beroperasi penuh.'], ['palet', 45, 'Bengkel kayu aktif, 14 pekerja.'], ['menara', 52, 'Peralatan panjat lengkap dan bersertifikat.']];
const ADUAN = [['arunika', 16, 'Dua penawar kemasan selalu datang bersama dan harganya beda tipis.'], ['galian', 11, 'Satu pekerjaan dipecah supaya tidak perlu lelang.'], ['niagatex', 24, 'Pemasok seragam itu rumahnya orang pembelian.'], ['koldi', 39, 'Tagihan Oktober sepertinya dibayar dua kali.'], ['mitrakarsa', 31, 'Tagihan kebersihan masuk ke rekening pribadi.'], ['lintas', 29, 'Truk yang datang bukan truk yang ada di surat jalan.'], ['taman', 47, 'Taman tidak dirawat dua minggu berturut-turut.']];

/* catatan per sumber: inilah yang dicari pengguna. f = [label, isi, rahasia?] */
const rp = jt => jt >= 1000 ? 'Rp' + (jt / 1000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' miliar' : 'Rp' + jt.toLocaleString('id-ID') + ' juta';
const CAT = [], cat = (id, s, v, t, h, f, x = {}) => CAT.push({ id, s, v, t, h, f, ...x });
PEMASOK.forEach(v => { const h = hash(v.id);
  cat('ak-' + v.id, 'akta', v.id, 'Akta ' + v.n, 1 + h % 20, [['Berdiri', v.bln < 24 ? v.bln + ' bulan lalu' : Math.floor(v.bln / 12) + ' tahun lalu'], ['Alamat', v.al], ['Direktur', v.dir], ['Pemilik', v.pem]]);
  cat('pj-' + v.id, 'pajak', v.id, 'Status pajak ' + v.n, 1 + h % 9, [['Status', v.pajak], ['Lapor terakhir', v.pajak === 'Aktif' ? 'Tepat waktu' : 'Tidak lapor 7 bulan']]);
  cat('iz-' + v.id, 'izin', v.id, 'Izin usaha ' + v.n, 1 + h % 12, [['Bidang', v.b], ['Berlaku', v.izin < 0 ? `Habis ${-v.izin} hari lalu` : `${v.izin} hari lagi`]]);
  cat('ms-' + v.id, 'master', v.id, 'Data induk ' + v.n, 3 + h % 60, [['Bank', v.bank], ['Rekening', v.rek, 1], ['Atas nama', v.an], ['Terdaftar untuk', v.c.map(c => co[c].n).join(', ')]]);
  if (v.plat.length) cat('kd-' + v.id, 'armada', v.id, 'Kendaraan ' + v.n, 5 + h % 30, [['Jumlah', v.plat.length + ' kendaraan'], ['Pelat', v.plat.join(', ')]]); });
BELI.forEach(p => { cat('po-' + p.no.slice(3), 'beli', p.v, `${p.no}, ${p.brg}`, p.h, [['Pembeli', co[p.c].n], ['Nilai', rp(p.jt)], ['Faktur', p.inv]], { c: p.c }); if (p.byr != null) cat('by-' + p.no.slice(3), 'bayar', p.v, `Pembayaran ${p.inv}`, p.byr, [['Dibayar oleh', co[p.c].n], ['Nilai', rp(p.jt)], ['Untuk', p.no], ['Rekening', pm[p.v].rek, 1]], { c: p.c }); });
PERKARA.forEach(([v, t, st, h, d], i) => cat('pk-' + i, 'perkara', v, `${t}, ${pm[v].n}`, h, [['Keadaan', st], ['Isi', d]]));
HITAM.forEach(([v, h, d], i) => cat('ht-' + i, 'hitam', v, `${pm[v].n} dihentikan`, h, [['Alasan', d]]));
BERITA.forEach(([v, t, h], i) => cat('br-' + i, 'berita', v, t, h, [['Media', ['Harian Niaga', 'Kabar Usaha', 'Warta Daerah'][i % 3]]]));
KUNJUNGAN.forEach(([v, h, d], i) => cat('kj-' + i, 'kunjungan', v, 'Kunjungan ke ' + pm[v].n, h, [['Alamat', pm[v].al], ['Catatan', d]]));
ADUAN.forEach(([v, h, d], i) => cat('ad-' + i, 'aduan', v, 'Aduan tentang ' + pm[v].n, h, [['Isi', d], ['Pelapor', 'Tidak disebutkan']]));
KARYAWAN.forEach(k => cat('hr-' + k.id, 'karyawan', null, k.n, 30, [['Bekerja di', co[k.c].n], ['Alamat', k.al, 1], ['Rekening gaji', k.rek, 1]], { kr: k.id }));
const ct = idx(CAT);

/* kasus: jenis menentukan paket pencarian yang disarankan */
const JENIS = { pemasok: ['Pemasok baru', 'profil', 'Layakkah menjadi pemasok kita?'], harga: ['Dugaan penawar bersekongkol', 'pemilik', 'Apakah para penawar benar-benar bersaing?'], faktur: ['Faktur dan pembayaran', 'belanja', 'Apakah tagihannya wajar dan dibayar sekali?'], kepentingan: ['Benturan kepentingan', 'kepentingan', 'Apakah ada hubungan dengan karyawan kita?'], kendaraan: ['Kendaraan pemasok', 'kendaraan', 'Apakah kendaraannya benar milik mereka?'], ulang: ['Pemasok lama dicek ulang', 'profil', 'Masih layakkah diteruskan?'] };
const PRIO = { 1: ['Mendesak', 'red'], 2: ['Penting', 'orange'], 3: ['Biasa', 'grey'] };
/* no, judul, jenis, perusahaan, pemasok, prioritas, pemeriksa, umur, batas (hari), dipertaruhkan (juta), terbatas, paket yang sudah dijalankan, sampai mana: 0 baru, 1 dicari, 2 bukti tersimpan, 3 dinilai dan dikirim, 4 diputuskan */
const KASUS0 = [
  ['K-118', 'Dua penawar kemasan untuk Boga', 'harga', 'boga', 'arunika padma', 1, 'alya', 9, 4, 1900, 0, 'pemilik', 2, { sel: 'kemasan' }],
  ['K-117', 'Enam pesanan galian di ruas yang sama', 'faktur', 'konstruksi', 'galian', 1, 'bima', 7, 5, 583, 0, 'belanja', 1],
  ['K-116', 'Kontrak solar untuk pemasok berumur empat bulan', 'pemasok', 'tambang', 'bintang', 1, 'alya', 5, 3, 2400, 0, '', 0],
  ['K-115', 'Tagihan truk pendingin Oktober', 'faktur', 'logistik', 'koldi', 2, 'bima', 12, 2, 152, 0, 'belanja', 3],
  ['K-114', 'Pemasok seragam dan staf pembelian Retail', 'kepentingan', 'retail', 'niagatex', 1, 'ratna', 14, 6, 1020, 1, 'kepentingan', 3],
  ['K-113', 'Pemasok air minum pengganti di Farma', 'pemasok', 'farma', 'galon', 2, 'alya', 11, 8, 390, 0, 'profil', 2],
  ['K-112', 'Kelanjutan kontrak besi beton', 'ulang', 'konstruksi', 'bajatimur', 2, 'ratna', 10, 9, 4200, 0, 'profil', 3],
  ['K-111', 'Truk yang datang bukan truk di surat jalan', 'kendaraan', 'gudang', 'lintas', 2, 'bima', 8, 10, 330, 0, '', 0],
  ['K-110', 'Rekening pribadi untuk jasa kebersihan', 'faktur', 'properti', 'mitrakarsa', 2, 'bima', 20, 0, 420, 0, 'belanja pemilik', 4],
  ['K-109', 'Izin alat kesehatan yang habis', 'ulang', 'medika', 'alkes', 2, 'alya', 24, 0, 1650, 0, 'profil', 4],
  ['K-108', 'Distributor baru untuk Sulawesi', 'pemasok', 'retail', 'timurjaya', 3, 'alya', 30, 0, 1860, 0, 'profil', 4],
  ['K-107', 'Bahan baku plastik untuk Kemasan', 'ulang', 'kemasan', 'sagara', 3, 'ratna', 41, 0, 2500, 0, 'profil', 4],
  ['K-106', 'Panel surya untuk gudang Bali', 'pemasok', 'surya', 'panel', 3, 'alya', 55, 0, 3900, 0, 'profil', 4],
  ['K-105', 'Klinik rekanan karyawan', 'pemasok', 'medika', 'nara', 3, 'ratna', 62, 0, 780, 0, 'profil', 4],
  ['K-104', 'Aplikasi gaji untuk Hotel', 'pemasok', 'hotel', 'gajian', 3, 'bima', 73, 0, 360, 0, 'profil', 4],
  ['K-103', 'Pembelian palet setahun', 'faktur', 'gudang', 'palet', 3, 'bima', 88, 0, 330, 0, 'belanja', 4]
].map(([id, t, j, c, v, pr, by, umur, batas, jt, tb, pk, tahap, x]) => ({ id, t, j, c, v: v.split(' '), pr, by, umur, batas, jt, tb: !!tb, pk: pk ? pk.split(' ') : [], tahap, ...x }));

/* penilaian yang sudah dibuat pemeriksa: kasus > aturan > [hasil, alasan] */
const NILAI0 = {
  'K-115': { ganda: ['benar', 'Nomor faktur dan nilainya sama. Bank memastikan dua transfer.'] },
  'K-114': { karyawan: ['benar', 'Alamat di akta sama dengan alamat staf pembelian. Hubungannya tidak pernah dilaporkan.'] },
  'K-112': { perkara: ['benar', 'Perkaranya masih berjalan dan produksi turun ke satu giliran kerja.'] },
  'K-110': { nama: ['benar', 'Rekeningnya atas nama direktur, bukan perusahaan.'] },
  'K-109': { izin: ['wajar', 'Perpanjangan sudah diajukan sebelum izinnya habis. Tanda terimanya ada.'] }
};
/* keputusan yang sudah diambil: 0 lanjut, 1 lanjut dengan syarat, 2 jangan lanjut */
const PUTUS0 = { 'K-110': [1, 'maya', 12, 'Boleh lanjut setelah rekening diganti atas nama perusahaan.'], 'K-109': [1, 'hendra', 16, 'Lanjut. Pesanan baru menunggu izin terbit.'], 'K-108': [0, 'maya', 21, 'Gudang dan dokumennya sesuai.'], 'K-107': [0, 'maya', 33, 'Tidak ada tanda. Perkara Sagara Resindo milik perusahaan lain.'], 'K-106': [0, 'hendra', 45, 'Dokumen dan gudangnya sesuai.'], 'K-105': [0, 'maya', 52, 'Semua cabang yang dikunjungi beroperasi.'], 'K-104': [0, 'hendra', 64, 'Tidak ada tanda.'], 'K-103': [0, 'maya', 80, 'Pesanan dan pembayarannya cocok.'] };
