# E-Presensi & E-Rapor MDT Abdussalam

## Deploy ke GitHub Pages

1. Buat repository GitHub baru, misalnya `mdt-abdussalam`.
2. Upload seluruh isi paket ini ke **root repository** (bukan folder induknya).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. URL biasanya berbentuk `https://USERNAME.github.io/mdt-abdussalam/`.
7. Buka URL melalui Chrome Android. Pilih **Instal aplikasi** atau menu Chrome → **Tambahkan ke layar utama**.

## Catatan penting
- GitHub Pages hanya meng-host file frontend statis. Database dan sinkronisasi tetap memakai Google Apps Script/Google Sheets sesuai konfigurasi aplikasi.
- Pastikan URL Web App Google Apps Script sudah dipasang pada menu pengaturan aplikasi dan deployment GAS dapat diakses oleh akun yang sesuai.
- Jangan menyimpan kata sandi, token rahasia, atau kredensial privat di repository publik.
- Kamera QR dan Web NFC memerlukan HTTPS, izin browser, serta perangkat/browser yang kompatibel. Web NFC umumnya tersedia pada Chrome Android yang mendukungnya; tidak semua jenis kartu NFC menyediakan UID yang dapat dibaca.
- Cache PWA menyimpan app shell, bukan data Google Sheets/API. Pengambilan dan sinkronisasi data cloud tetap memerlukan internet.
