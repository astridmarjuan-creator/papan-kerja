# Papan Kerja

Papan kanban sederhana untuk melihat status tugas tim tanpa harus bertanya di chat.

Tiga fungsi saja, sesuai kebutuhan tim kecil yang non-teknis:

1. **Tambah tugas** — nama tugas, penanggung jawab, status awal.
2. **Ubah status** — geser (drag-and-drop) antar kolom di laptop, atau tombol panah di kartu (bekerja di HP maupun laptop).
3. **Lihat semua tugas dalam satu layar** — 3 kolom: Belum Mulai / Dikerjakan / Selesai, setiap kartu menampilkan nama tugas + penanggung jawab.

Semua tugas disimpan di satu database bersama (bukan per-device), jadi semua orang di tim melihat data yang sama. Cukup buka link di browser, tanpa install apa pun.

## Menjalankan secara lokal

```bash
npm install
```

Butuh koneksi ke database Postgres. Cara tercepat: buat project di [Vercel](https://vercel.com), hubungkan database (lihat langkah di bawah), lalu tarik env var-nya:

```bash
vercel env pull .env.local
npm run dev
```

Buka http://localhost:3000.

## Deploy (sekali saja, dilakukan oleh admin tim)

1. Push repo ini ke GitHub, lalu import sebagai project baru di [vercel.com/new](https://vercel.com/new). Next.js terdeteksi otomatis, tinggal klik **Deploy**.
2. Setelah deploy, buka tab **Storage** pada project di dashboard Vercel → **Create Database** → pilih **Postgres** (Neon) → **Connect** ke project ini. Vercel otomatis mengisi env var `DATABASE_URL`.
3. Redeploy project (Vercel biasanya melakukan ini otomatis setelah database terhubung). Tabel `tasks` dibuat otomatis saat aplikasi pertama kali diakses.
4. Bagikan link deployment ke tim (8 orang). Selesai — tidak ada instalasi atau login yang perlu dilakukan tim.

## Struktur singkat

- `app/page.tsx` + `components/Board.tsx` — tampilan papan kanban (client-side, polling setiap 4 detik agar semua orang melihat data terbaru).
- `app/api/tasks/route.ts` — daftar & tambah tugas.
- `app/api/tasks/[id]/route.ts` — ubah status tugas.
- `lib/db.ts` — koneksi Postgres (Neon serverless driver) & pembuatan tabel otomatis.

Daftar nama penanggung jawab pada form "Tugas Baru" otomatis terisi dari nama-nama yang sudah pernah dipakai (bukan daftar tetap) — tim tetap bisa mengetik nama bebas.
