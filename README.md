# Usut

Periksa pemasok dan aduan, dari pencarian sampai keputusan. Demo untuk holding fiktif dengan 27 perusahaan: https://yonaa.github.io/usut/

Semua perusahaan, orang, alamat, dan nomor di sini rekaan. Yang Anda ubah hanya tersimpan di browser Anda.

Tersedia dalam bahasa Indonesia dan Inggris (tombol EN / ID di bilah atas). Aplikasinya ditulis dalam bahasa Indonesia; terjemahannya ada di `src/en.js`.

## Alurnya

    kasus  ->  pencarian  ->  bukti  ->  nilai tanda  ->  laporan  ->  keputusan

Setiap kasus selalu punya satu tombol langkah berikutnya. Setiap tindakan masuk ke jejak audit.

## Halaman

| Halaman | Menjawab |
|---|---|
| Dasbor | Kasus mana yang menunggu saya? |
| Kasus | Sudah sampai mana, dan apa langkah berikutnya? |
| Pencarian | Apa saja catatan tentang pemasok ini, dan mana yang janggal? |
| Laporan | Apa yang terbukti, apa yang belum diperiksa, dan apa sarannya? |
| Penyusun visual | Bagian dan bukti mana yang masuk laporan, dan bagaimana susunannya? |
| Pemasok | Apa yang kita tahu tentang mereka, dan siapa yang terhubung? |
| Sumber data | Sumber mana yang menyala, dan berapa biayanya? |
| Paket pencarian | Sumber mana yang dibuka untuk pertanyaan apa? |
| Jejak audit | Siapa melakukan apa, dan kapan? |
| Aturan dan orang | Kapan tanda muncul, dan siapa boleh apa? |

## Pustaka data

48 pemasok, 460 pesanan, dan 1.200 catatan dari 13 sumber, saling cocok satu sama lain. Tanda tidak ditulis, tetapi dihitung dari catatan itu dengan 13 aturan di `src/mesin.js`. Batasnya bisa diubah di halaman Aturan dan orang.

## Batasnya

- Aturan sederhana, bukan model AI. Tanda bisa keliru, karena itu selalu ada kemungkinan wajarnya.
- Saran dihitung dari tanda terberat yang dinilai benar, dan belum diuji pada kasus nyata.
- Hak akses dan sidik jejak audit hanya berjalan di browser, jadi belum aman untuk data asli.
- Uji sumber dan biaya pencarian hanya contoh. Tidak ada sistem luar yang dihubungi.
- Tidak ada halaman masuk, pencarian media sosial pribadi, nomor KTP, atau catatan kesehatan.

## Membangun dan menguji

`./build.sh` menggabungkan `src/` menjadi satu `demo/index.html`. `JSDOM_PATH=<folder jsdom> node smoke.js` menjalankan pemeriksaan; tambahkan `halaman`, `alur`, atau `inggris` untuk sebagian saja.

Huruf: Libre Franklin, SIL Open Font License.
