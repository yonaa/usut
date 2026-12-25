/* ---------- mesin: tanda dihitung dari catatan, bukan ditulis ---------- */
// aturan: nama, berat (3 berat, 2 sedang, 1 ringan), sumber yang harus sudah dibuka, kemungkinan wajarnya, cara memastikan
const ATURAN = {
  rek: ['Rekening yang sama', 3, ['master'], 'Satu grup usaha memakai satu rekening penampung.', 'Minta surat dari bank tentang pemilik rekening.'],
  ganda: ['Faktur dibayar dua kali', 3, ['bayar'], 'Pembayaran pertama gagal, lalu diulang.', 'Cocokkan dengan mutasi bank.'],
  karyawan: ['Alamat sama dengan karyawan', 3, ['akta', 'karyawan'], 'Karyawan menyewakan rumahnya sebagai kantor.', 'Tanyakan ke karyawan, didampingi bagian SDM.'],
  hitam: ['Ada di daftar hitam', 3, ['hitam'], 'Masalah lamanya sudah diperbaiki.', 'Baca alasan penghentiannya, lalu uji ulang.'],
  alamat: ['Alamat yang sama', 2, ['akta'], 'Keduanya menyewa di gedung yang sama.', 'Datangi alamatnya, dan lihat berapa kantor yang ada.'],
  dir: ['Direktur yang sama', 2, ['akta'], 'Satu orang boleh memimpin dua perusahaan.', 'Tanyakan alasan memakai dua perusahaan.'],
  pecah: ['Pesanan tepat di bawah batas', 2, ['beli'], 'Pekerjaannya memang bertahap.', 'Bandingkan lokasi dan tanggal tiap pesanan.'],
  nama: ['Rekening bukan atas nama perusahaan', 2, ['master'], 'Usaha perorangan sering memakai rekening pemiliknya.', 'Minta rekening atas nama perusahaan.'],
  plat: ['Kendaraan didaftarkan dua pemasok', 2, ['armada'], 'Truknya disewa bergantian.', 'Minta salinan surat kendaraan.'],
  perkara: ['Perkara masih berjalan', 2, ['perkara'], 'Gugatan belum tentu dikabulkan.', 'Baca berkas perkaranya, dan tanyakan dampaknya.'],
  muda: ['Perusahaan sangat baru', 1, ['akta', 'beli'], 'Pendirinya bisa saja sudah berpengalaman.', 'Minta daftar pekerjaan pendirinya sebelum ini.'],
  izin: ['Izin sudah habis', 1, ['izin'], 'Perpanjangannya sedang diproses.', 'Minta tanda terima perpanjangan.'],
  pajak: ['Nomor pajak tidak aktif', 1, ['pajak'], 'Terlambat lapor, dan bisa diaktifkan lagi.', 'Minta bukti lapor terbaru.']
};
const BATAS0 = { batas: 100, dekat: 10, hari: 30, bulan: 12 }, BERAT = { 3: ['Berat', 'red'], 2: ['Sedang', 'orange'], 1: ['Ringan', 'grey'] };
const kelompok = f => { const m = new Map(); PEMASOK.forEach(v => [].concat(f(v)).forEach(k => { if (k) m.set(k, [...(m.get(k) || []), v]); })); return [...m].filter(([, a]) => a.length > 1); };
const hitungTanda = B => { const T = [], ada = (r, v, rec, t, x) => T.push({ id: r + ':' + v.join('+'), r, v, rec, t, x, lv: ATURAN[r][1] }), nn = a => a.map(v => v.n).join(' dan ');
  kelompok(v => v.rek).forEach(([k, a]) => ada('rek', a.map(v => v.id), a.map(v => 'ms-' + v.id), `${nn(a)} memakai rekening yang sama, berakhiran ${k.slice(-4)}.`, k));
  kelompok(v => v.al).forEach(([k, a]) => ada('alamat', a.map(v => v.id), a.map(v => 'ak-' + v.id), `${nn(a)} terdaftar di ${k}.`, k));
  kelompok(v => v.dir).forEach(([k, a]) => ada('dir', a.map(v => v.id), a.map(v => 'ak-' + v.id), `${k} memimpin ${nn(a)}.`, k));
  kelompok(v => v.plat).forEach(([k, a]) => ada('plat', a.map(v => v.id), a.map(v => 'kd-' + v.id), `${k} didaftarkan oleh ${nn(a)}.`, k));
  PEMASOK.forEach(v => { const P = BELI.filter(p => p.v === v.id);
    if (v.an !== v.n) ada('nama', [v.id], ['ms-' + v.id], `Rekening ${v.n} atas nama ${v.an}.`);
    if (v.izin < 0) ada('izin', [v.id], ['iz-' + v.id], `Izin ${v.n} habis ${-v.izin} hari lalu.`);
    if (v.pajak !== 'Aktif') ada('pajak', [v.id], ['pj-' + v.id], `Nomor pajak ${v.n} tidak aktif.`);
    const besar = P.filter(p => v.bln * 30 - p.h < B.bulan * 30).sort((a, b) => b.jt - a.jt)[0]; if (v.bln < B.bulan && besar) ada('muda', [v.id], ['ak-' + v.id, 'po-' + besar.no.slice(3)], `${v.n} baru berumur ${v.bln} bulan, tetapi sudah mendapat pesanan ${rp(besar.jt)}.`);
    KARYAWAN.filter(k => k.al === v.al).forEach(k => ada('karyawan', [v.id], ['ak-' + v.id, 'hr-' + k.id], `Alamat ${v.n} sama dengan alamat ${k.n}.`));
    const inv = {}; P.filter(p => p.byr != null).forEach(p => (inv[p.inv] ||= []).push(p)); Object.entries(inv).filter(([, a]) => a.length > 1).forEach(([n, a]) => ada('ganda', [v.id], a.map(p => 'by-' + p.no.slice(3)), `Faktur ${n} senilai ${rp(a[0].jt)} dibayar ${a.length} kali.`));
    v.c.forEach(c => { const D = P.filter(p => p.c === c && p.jt < B.batas && p.jt >= B.batas * (1 - B.dekat / 100)).sort((a, b) => b.h - a.h); let g = []; D.forEach((p, i) => { const s = D.slice(i).filter(q => p.h - q.h <= B.hari); if (s.length > g.length) g = s; }); if (g.length >= 3) ada('pecah', [v.id], g.map(p => 'po-' + p.no.slice(3)), `${g.length} pesanan ${v.n} dalam ${g[0].h - g.at(-1).h} hari, semuanya sedikit di bawah batas lelang ${rp(B.batas)}. Jumlahnya ${rp(g.reduce((a, p) => a + p.jt, 0))}.`); }); });
  PERKARA.forEach(([v, t, st], i) => st === 'Berjalan' && ada('perkara', [v], ['pk-' + i], `${pm[v].n} menghadapi perkara: ${t.toLowerCase()}.`));
  HITAM.forEach(([v], i) => ada('hitam', [v], ['ht-' + i], `${pm[v].n} pernah dihentikan oleh grup.`));
  return T.sort((a, b) => b.lv - a.lv); };

/* pencarian: nama persis dulu, lalu yang terhubung, lalu yang hanya mirip */
const rapi = s => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\b(pt|cv|ud)\b/g, ' ').replace(/\s+/g, ' ').trim();
const cariCat = (q, src) => { const k = rapi(q), H = new Map(); if (k.length < 3) return []; const T = k.split(' '), set = (v, n, w) => { if (!H.has(v) || H.get(v)[0] < n) H.set(v, [n, w]); };
  PEMASOK.forEach(v => { const n = rapi(v.n), t = n.split(' '); if (n === k) set(v.id, 99, 'Nama persis sama'); else if (rapi(v.dir) === k || rapi(v.pem) === k) set(v.id, 95, `${v.dir.toLowerCase() === q.trim().toLowerCase() ? 'Direktur' : 'Pemilik'} perusahaan ini`); else if (v.plat.some(p => rapi(p) === k)) set(v.id, 95, 'Pelat nomor terdaftar di sini'); else if (rapi(v.al) === k || v.rek === k) set(v.id, 95, 'Alamat atau rekening persis sama'); else if (k.length > 3 && T.every(x => t.some(y => y.startsWith(x)))) set(v.id, 80, 'Sebagian namanya sama'); else if (T[0].length > 3 && t[0] === T[0]) set(v.id, 45, 'Hanya kata depannya sama, bisa jadi perusahaan lain'); });
  if ([...H.values()].some(x => x[0] === 99)) H.forEach((x, v) => x[0] === 80 && H.set(v, [50, 'Namanya mirip, tetapi perusahaan lain']));
  [...H].filter(([, x]) => x[0] >= 80).forEach(([id]) => { const a = pm[id]; PEMASOK.forEach(b => { if (b.id === id) return; const w = a.rek === b.rek ? 'rekening' : a.al === b.al ? 'alamat' : a.dir === b.dir ? 'direktur' : a.plat.some(p => b.plat.includes(p)) ? 'kendaraan' : ''; if (w) set(b.id, 88, `Terhubung dengan ${a.n} lewat ${w} yang sama`); }); });
  const kr = new Map(); [...H].filter(([, x]) => x[0] >= 80).forEach(([id]) => KARYAWAN.forEach(x => (x.al === pm[id].al || x.rek === pm[id].rek) && kr.set(x.id, [90, `Alamatnya sama dengan ${pm[id].n}`])));
  return CAT.filter(c => src.includes(c.s)).flatMap(c => { const x = c.kr ? kr.get(c.kr) : H.get(c.v); return x ? [{ c, n: x[0], w: x[1] }] : c.s === 'beli' && rapi(c.t).startsWith(k) && /\d/.test(k) ? [{ c, n: 95, w: 'Nomor pesanan sama' }] : []; }); };
const yakinT = n => n >= 95 ? ['Pasti cocok', 'green'] : n >= 80 ? ['Kemungkinan besar', 'blue'] : ['Belum tentu sama', 'orange'];
/* saran: hanya tanda yang sudah dinilai benar yang dihitung */
const PILIHAN = [['Boleh lanjut', 'green'], ['Lanjut dengan syarat', 'orange'], ['Jangan lanjut dulu', 'red']];
const hitungSaran = B => B.some(t => t.lv === 3) ? 2 : B.length ? 1 : 0;
