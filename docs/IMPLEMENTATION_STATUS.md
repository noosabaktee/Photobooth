# Implementation status - 30 November 2026

<<<<<<< HEAD
## 30 November 2026 - animasi persiapan booth

- Loader di tengah area booth menampilkan strip foto, kilau, dan bar bergerak selama pemuatan bingkai. Status dibacakan melalui `role="status"`. Ilustrasi bersifat dekoratif dan mengikuti preferensi reduced motion serta tombol animasi.
- Loader hilang ketika kamera siap dibuka. Jika bingkai gagal dimuat, pengguna dapat mencoba lagi. Preview desktop 1366x768 dan HP 320x568 diperiksa dengan respons bingkai yang ditahan di tes browser.
- PASS: format, lint, typecheck, build produksi, 73 tes unit dan integrasi, serta tiga skenario Chromium untuk loading, pemulihan error, dan preferensi animasi.

=======
>>>>>>> d99421056f078bbacad9ca6484c495f4f98f347b
## 30 November 2026 - bingkai dan pengaturan di disk website

- Semua route bingkai dan pengaturan memakai `LocalFrameStorage` di `PHOTOBOOTH_DATA_DIR/frames` pada kedua mode. PNG, thumbnail, revisi dan JSON privat tersedia lintas restart. Folder data baru dipasang atomik dan berisi tiga bingkai bawaan. Upload hasil tetap memakai adapter Drive atau demo sesuai `STORAGE_MODE`.
- Impor read-only lokal dari Drive berhasil untuk tiga bingkai dan pengaturan timer 15 detik. Copy mempertahankan UUID frame, status, revisi, dan riwayat aset. Pengaturan lama memakai pemilihan default. Tidak ada sesi hasil yang diunggah dalam migrasi.
- `frames:migrate-drive` menyiapkan folder terpisah sebelum dipasang dan menolak penimpaan koleksi lokal. Panduan deploy mencatat direktori persisten, backup, dan cara impor pada server produksi. Tes route memeriksa PNG publik pada mode Drive tanpa kredensial. PASS: format, lint, typecheck/build produksi, 73/73 unit/integrasi dan tujuh skenario browser terarah. Uji `next start` membaca konfigurasi dan PNG impor lokal dalam mode google-drive tanpa OAuth. Data runtime dikecualikan dari trace build. Tes ulang QR lulus setelah fixture PNG memakai footer polos. Kamera lanjutan menunggu loading frame selesai dan reset timer dijalankan satu kali. Migrasi hanya dijalankan pada workspace lokal, deployment produksi belum dilakukan.

## 30 November 2026 - dekorasi latar Hoya-Hoya Days

- Rute `/` dan `/booth` memakai backdrop CSS bernuansa Kalbe Morinaga Indonesia. Pola titik, gelombang mint dan krem, strip foto ilustratif, dan aksen merah menghias tepi layar.
- Dekorasi berada di belakang kontrol dan media, tidak menangkap input, dan tersembunyi dari pembaca layar. Layar ringkas memakai desain yang lebih ringan. Gerak dekorasi mengikuti preferensi reduced motion dan tombol animasi booth.
- Preview desktop dan HP diperiksa dengan kamera sintetis. Posisi strip pada desktop sempit disesuaikan setelah pemeriksaan visual. PASS: format, lint, typecheck, build, 71 tes unit/integrasi dalam dua run dan delapan skenario browser terarah dalam dua run (satu viewport diuji ulang). Delapan tes video lulus sendiri setelah run pertama berbenturan dengan direktori sementara FFmpeg dari tes browser. Verifikasi browser mencakup tampilan tanpa scroll, QR, dan pengaturan animasi.

## 29 November 2026 - tema KMI, tombol shutter, dan batas kolase Drive

- Layar booth menampilkan identitas Hoya-Hoya Days dan Kalbe Morinaga Indonesia. Palet, latar kamera, dan status kotak jepretan diperbarui. Tombol mulai menggunakan shutter bulat dengan nama aksesibel dan umpan balik tekan.
- PNG final untuk Drive dibatasi 1.000.000 byte setelah QR ditambahkan. Kolase yang terlalu besar diperkecil secara proporsional sebelum upload. Preview dan unduhan memakai byte yang sama dengan file Drive. Validasi batas request dan batas MP4 tetap terpisah.
- Regresi penyimpanan memakai gambar sintetis di atas 1 MB dan memeriksa batas file, kecocokan byte respons, serta QR folder. PASS: format, lint, typecheck, production build, 71/71 unit/integration, dan 12 skenario browser terarah setelah memperbarui tes yang masih memakai label bingkai lama. Shutter bulat dan tata letak tanpa scroll diuji di sembilan viewport. Preview desktop 1366x768 dan HP 320x568 diperiksa visual. Tes penyimpanan memakai adapter mock.

## 27 November 2026 - kartu video kompak dan thumbnail landscape (selesai)

- Kartu MP4 diubah menjadi landscape 4:3, 1440 x 1080 agar ruang samping tidak berlebihan. Area foto tetap mengikuti rasio slot template dan dibatasi 1312 x 776; posisi footer event, ukuran teks, margin dan QR disusun ulang. QR tetap di bawah, background sesuai tema, kolase portrait dan urutan enam detik tidak berubah.
- Tiga kotak preview jepretan kini mengikuti rasio foto template, termasuk sebelum capture; tinggi portrait dari breakpoint lama tidak lagi memaksa bentuk kotak. Gambar thumbnail diposisikan di dalam kotak agar dimensi intrinsik tidak meregangkan grid. Preview MP4 memakai elemen landscape dan background transparan, tanpa checkerboard di sekelilingnya.
- Preview ilustrasi sintetis Mint/Film diperiksa sebelum pengujian. Regresi browser mengukur ketiga thumbnail pada sembilan viewport. Encoder dan validasi server diperbarui bersama ukuran ekspor browser, docs dan fixtures; perlu deploy frontend/backend bersamaan lalu refresh booth. PASS: lint, format, typecheck, production build, 71/71 unit/integration dengan `npm test -- --testTimeout 15000`, dan 28/28 E2E Chromium dalam satu run. Run unit default pertama melewati batas lima detik pada tes upload resumable yang tidak diubah; batas I/O run ulang menjadi 15 detik tanpa mengubah assertion atau kode produksi. QR ketiga tema terbaca; thumbnail landscape terbukti pada sembilan viewport tanpa scroll. Preview kartu Mint/Film dan tampilan kamera/thumbnail 1366x768 diperiksa visual. Tidak memakai credential, tidak upload Drive riil; perubahan belum deploy.

## 27 November 2026 - rasio video sama dengan slot foto (selesai)

- Menghapus rasio pose/capture ultrawide 20:9 tetap. `videoPhotoArea` menghitung rasio dari lebar/tinggi slot dalam piksel template, lalu memasangnya proporsional di tengah area video. Setiap seed dan slot custom mengikuti ukuran foto aslinya; koordinat normalized dikalikan dimensi PNG terlebih dahulu.
- Kamera live dan capture mengikuti slot yang sedang diambil beserta cropPosition. Ekspor MP4 memakai rasio slot yang sama dan matte menyesuaikan area foto. Wadah MP4 tetap 1920 x 1080, QR di footer bawah, kolase portrait dan durasi enam detik tetap.
- Regresi ditambah untuk tiga seed, custom slot tinggi/lebar, kamera sembilan viewport dan input portrait. PASS: lint, format, typecheck, production build, 71 unit/integration tests dan 28/28 E2E Chromium (sembilan viewport). MP4 hasil browser diperiksa visual; area pose kini sama rasionya dengan slot cetak, QR ketiga tema terbaca. Loader manifest JSON E2E diperbaiki dengan import attribute Node sebelum run sukses penuh. Tidak memakai credential atau mengunggah media ke Drive riil. Perubahan lokal, perlu deploy ulang dan refresh booth.

## 27 November 2026 - kamera capture landscape (selesai)

- Memperbaiki kamera, bukan hanya artwork MP4: constraint ideal 1920 x 1080 dan 16:9, live viewport dikunci landscape mengikuti area pose video. Stage menyesuaikan ruang layar tanpa mengubah rasio preview menjadi portrait. Placeholder pada stage pendek disederhanakan.
- Capture center-cover memakai area yang sama dengan preview; stream portrait/4:3 tetap menghasilkan jepretan landscape tanpa rotasi/stretch. Mirror konsisten. PNG tetap mengikuti template portrait, MP4 dan QR footer tetap seperti desain terakhir. Kunjungan pertama manual dan lanjutan otomatis tidak berubah.
- Regresi browser ditambah untuk rasio kamera di sembilan viewport, constraint kamera, dan stream portrait sintetis yang menghasilkan tiga capture landscape. PASS: format, lint, typecheck, build, 67 unit/integration tests dan 28/28 E2E Chromium. Rasio kamera landscape terbukti pada sembilan viewport desktop/HP; tiga capture dari stream portrait sintetis memiliki crop/rasio yang benar. Preview desktop 1920x1080 dan HP 320x568 diperiksa visual. Tidak memakai credential atau upload Drive riil. Perubahan lokal, perlu deploy ulang dan refresh halaman booth.

## 27 November 2026 - komposisi bingkai video (selesai)

- Area foto diperlebar menjadi 1760 x 792 (20:9, cover), lebih dari 90% lebar MP4 1920 x 1080. Margin kiri/kanan 80 px, atas 40 px; foto tetap dominan di atas, tanpa header menutupi pose. Kolase portrait dan crop slot cetak tidak diubah.
- Artwork video tersendiri mempertahankan tema film hitam/cream, gingham pink dan mint. Perforasi kecil, matte 8 px, radius foto lebih halus, motif lebih kecil dan footer berhierarki: identitas event rata kiri, ajakan scan dan QR rata kanan. Tidak menyalin foto, logo atau artwork contoh pengguna.
- `videoArtwork` kini dipakai bersama oleh browser dan stamping server untuk mencegah perbedaan spacing/font/footer. QR folder tetap di bawah; durasi enam detik dan urutan 1-2-3-1-2-3 tetap sama. Mock tetap tanpa QR/link Drive palsu.
- Preview ketiga tema diperiksa dengan ilustrasi sintetis lokal di `.qa/` ignored. PASS: lint, format, typecheck, production build, 67/67 unit/integration tests dan 7/7 E2E Chromium terarah (ekspor otomatis, QR video ketiga tema, serta viewport 1920x1080, 320x568 dan 667x375 tanpa scroll). MP4 hasil browser juga diperiksa visual. Run unit pertama mengalami timeout lima detik pada tes QR cetak yang tidak diubah; run ulang penuh tanpa build bersamaan lulus 67/67 tanpa perubahan batas waktu. Tidak ada perubahan credential atau upload Drive riil; perlu deploy ulang dan refresh tab booth.

## 27 November 2026 - QR video kembali di bawah (selesai)

- MP4 tetap landscape 1920 x 1080. Area pose 1280 x 720 di atas hanya menampilkan foto; nama event/perusahaan, keterangan dan QR berada di footer bawah. Background footer melanjutkan tema film/gingham/mint tanpa panel warna terpisah. Kolase PNG tetap portrait dan tidak diubah.
- Layout browser dan stamping server memakai koordinat bersama. QR folder asli tetap terlihat sepanjang enam detik; urutan dan durasi video tidak berubah. Regresi browser memeriksa footer di bawah area pose, dan tes FFmpeg memeriksa decode QR enam titik waktu untuk ketiga tema.
- PASS: lint, format, typecheck, production build, 67 unit/integration tests dan 28/28 E2E Chromium dalam satu run. QR footer ketiga tema terbaca pada enam titik video; preview hitam/pink/mint diperiksa visual, sembilan viewport desktop/HP tanpa scroll tetap lulus. Tidak ada perubahan credential, environment atau seed, tidak upload Drive riil. Deploy ulang lalu refresh tab booth agar artwork browser dan stamping server sama.

## 27 November 2026 - video landscape (selesai)

- MP4 dan pose JPEG encoder diubah menjadi 1920 x 1080 (16:9); kolase PNG dan slot cetak portrait tidak diubah. Area foto video tersendiri 1200 x 675, cover tanpa stretching, mirror/crop mengikuti capture. Urutan 1-2-3-1-2-3 tetap enam detik, satu detik per foto, 30 fps H.264 tanpa audio.
- Tema video mengikuti seed. Header dipusatkan di atas area foto; QR folder riil pada panel kanan melanjutkan artwork tanpa menutup pose. Encoder, validator upload, stamping dan preview/download memakai orientasi yang sama. Mock tetap tanpa QR/link Drive palsu.
- PASS: 67 unit/integration tests (enam file), lint, format, typecheck dan production build. Regresi FFmpeg memeriksa decode penuh MP4 1920 x 1080, urutan seluruh 180 frame dan QR sisi kanan ketiga tema di enam titik durasi, input portrait lama ditolak, serta cleanup file sementara. PASS: 28/28 E2E Chromium dalam satu run, termasuk pose/mirror, PNG portrait tetap, QR ketiga tema dan sembilan viewport desktop/HP tanpa scroll. Preview video hitam, pink dan mint diperiksa secara visual. Perubahan lokal, belum deploy; tidak melakukan upload Drive riil atau memakai foto pribadi. Deploy frontend dan backend bersamaan, lalu refresh tab booth agar JPEG encoder lama tidak terkirim. Tidak perlu environment atau seed baru.

## Diagnosis akses Drive lokal - 25 November 2026

- Uji baca metadata folder Drive memakai loader environment yang sama dengan aplikasi menghasilkan HTTP 400 `invalid_grant`. Seluruh key konfigurasi yang diperlukan terisi; nilai credential tidak dicetak. Kegagalan terjadi saat otorisasi Google sebelum metadata folder dibaca, sehingga belum dapat menyimpulkan kuota atau ACL folder bermasalah.
- Tindakan pemulihan: OAuth ulang dengan `npm run drive:auth -- --save-env`, akun/client yang sama, lalu restart aplikasi. Jika server memakai token yang sama, perbarui secret server secara privat dan restart service. Tidak melakukan bootstrap/seed, mengubah folder, mengunggah foto, mengganti token atau memulai consent pada diagnosis ini.
- Status Testing External dapat membatasi refresh token menjadi tujuh hari, tetapi penyebab spesifik token ini tidak disimpulkan tanpa pemeriksaan konfigurasi Cloud. Script diagnostik lokal hanya di `.qa/` ignored; tidak menyimpan credential di output. Tidak ada perubahan kode aplikasi.

## Koreksi awal manual, lanjutan otomatis - 24 November 2026

- Kunjungan pertama `/` atau `/booth` memuat template lalu menunggu Buka kamera. Tidak ada getUserMedia sebelum klik. Sesudah hasil selesai, timer QR/Foto lagi menandai transisi satu kali pada history.state, membersihkan media, lalu reload; sesi berikutnya membuka kamera otomatis.
- Penanda hanya boolean nonpersonal, dikonsumsi sesudah template siap. Tidak menyimpan foto/QR/URL hasil ke history, cookie atau Web Storage. Refresh biasa kembali manual. Retry konfigurasi sebelum ada hasil tidak mengaktifkan kamera otomatis. Izin browser dan fallback kamera tetap berlaku.
- Teks bantuan, spesifikasi flow dan DEPLOY diperbarui. Regresi membuktikan jumlah permintaan kamera nol pada awal/refresh biasa, satu pada reload setelah QR, serta template admin terbaru tetap diterapkan. PASS: 28/28 E2E Chromium dalam satu run (termasuk sembilan viewport tanpa scroll), 67 unit/integration dalam dua batch lengkap (52 + 15), lint, format, typecheck dan production build. Kamera tetap meminta izin browser bila diperlukan. Perubahan lokal, belum deploy dan tidak melakukan upload Drive riil.

## Riwayat 24 November 2026 - kamera langsung dan template aktif admin

- Halaman `/` dan `/booth` langsung menyiapkan template acara tanpa pemilihan frame oleh peserta. Navbar publik dihapus, bantuan/privasi footer tetap tersedia.
- Pengaturan JSON Drive ditambah `activeFrameId` nullable dengan kompatibilitas file lama. Admin memilih dari template published; draft tidak boleh diaktifkan. Default konfigurasi lama memakai template published pertama. Jika pilihan eksplisit di-unpublish/arsip, booth berhenti dengan error agar operator mengganti pilihan.
- Kamera dibuka otomatis sesudah overlay siap. Browser tetap dapat meminta izin kamera; tombol Buka kamera menjadi fallback ketika izin/perangkat gagal. Countdown tetap dipicu peserta.
- Timer QR dan tombol sesi baru membersihkan media lalu memuat ulang halaman; sesi baru mengambil pengaturan terbaru dan membuka kamera kembali. Perubahan admin diambil pada page load berikutnya, sesi yang sudah mengambil snapshot tetap utuh. URL guest tidak dapat memilih frame. Tidak mendeteksi scan HP; timer/Foto lagi yang memicu reload.

- File implementasi: `kiosk-settings.ts`, repository settings, public settings API, `AdminSettings`/dashboard, `Booth`, entry `/` dan `/booth`, header/help/metadata. Tidak menambah dependency, database, credential atau endpoint mutasi publik. API contract, CODEX_PROMPT, README, UI/arsitektur/operasi/testing dan DEPLOY diperbarui dengan prioritas alur terbaru.
- Chromium memverifikasi **28 skenario unik**. Run lengkap 27 skenario: 25 PASS, dua perlu diulang (Mint terganggu Fast Refresh saat source/build berubah; fixture Vintage belum memilih template Vintage). Ulang terarah Mint, Vintage dan timer pergantian ke Mint PASS. Skenario baru konfigurasi belum tersedia + auto-camera ditolak/manual retry juga PASS setelah fixture kegagalan dibuat stabil terhadap double effect development. Sembilan viewport 320x568 hingga 1920x1080 tetap tanpa scroll; admin memilih template dan guest mengabaikan query frame, auth, retry upload, PNG/MP4/QR, timer, cleanup dan reduced-motion tetap terverifikasi.
- **67 unit/integration tests** PASS dalam dua batch lengkap (52 + 15), termasuk migrasi JSON lama, persistensi pilihan, update durasi mempertahankan pilihan, draft/UUID ditolak tanpa menaikkan revision, ACL/publikasi template dan encode/stamp/decode video. Lint, format, typecheck dan production build akhir PASS.
- QA visual kamera langsung mobile diperiksa dengan media sintetis di `.qa/` ignored; navbar/galeri sudah tidak ada. Perubahan hanya lokal, belum deploy dan tidak mengunggah foto ke Drive riil. Operator: publish template -> Pengaturan antrean booth -> Template aktif booth -> Simpan pengaturan, lalu buka/reload booth dan izinkan kamera.

## Koreksi preview proses penyimpanan - selesai

- Bug terkonfirmasi: layar "Menyimpan momenmu" dan fallback gagal upload menampilkan komposisi mentah dengan panel hijau dari overlay Drive lama. Preview galeri/final sudah diperbarui, tetapi state ini terlewat.
- Preview browser kini menerapkan artwork dan geometri cetak yang sama sebelum encode/upload, dengan AREA QR non-scannable. Tema bawaan meneruskan pola/latar dan mengganti signature hijau lama; custom overlay meneruskan band footer seperti renderer server. Dekorasi SVG judul, marker dan label dibagi dengan renderer cetak.
- Komposisi mentah dipisahkan dalam ref memori untuk request dan retry, sehingga footer tidak ditambahkan dua kali. Preview loading/error/download lokal/mock memakai desain terkini; hasil Drive tetap memakai byte final dari server. Semua Blob URL dibersihkan saat reset/unmount; tidak ada endpoint/upload tambahan atau penyimpanan baru.
- Ditambahkan regresi Chromium untuk ketiga tema: overlay legacy disuntikkan, request ditahan, warna/geometri dibandingkan dengan renderer cetak, QR palsu ditolak, gagal/retry menjaga preview dan request mentah identik. Ketiga regresi legacy PASS. Run lengkap Chromium: 26 PASS dan satu tes interaksi sesi berikutnya tersendat saat jam simulasi masih dibekukan. Tes mengembalikan jam normal sebelum interaksi sesi baru; ulang dua kali PASS. Total 27 skenario browser terverifikasi, termasuk sembilan viewport tanpa scroll, timer, QR PNG/MP4, kamera, admin dan lifecycle. Format, lint, typecheck dan production build PASS. Seluruh **65 unit/integration tests** PASS dalam dua batch lengkap (51 + 14), termasuk route dan encode/stamp/decode MP4.

- File koreksi: `src/lib/print-preview-client.ts`, `src/lib/print-decoration.ts`, `src/lib/print-photo.ts`, `src/components/booth.tsx`, regresi `e2e/booth.spec.ts`, serta dokumen UI/testing ini. Screenshot pending ketiga tema diperiksa secara visual dengan kamera sintetis di `.qa/` ignored. Perubahan lokal; belum deploy, tidak melakukan upload Drive riil atau mengubah file hasil lama. Overlay seed yang sudah ada di Drive tidak perlu di-seed ulang untuk koreksi tampilan sesi baru.

## Preview seragam dan QR pada MP4

- Galeri guest, daftar admin dan preview builder memakai `renderFramePreview` + renderer hasil cetak yang sama. Layout area QR memiliki ukuran tetap, tidak tergantung panjang link; preview menggunakan penanda non-scannable “AREA QR”, bukan link Drive palsu. Proxy thumbnail tetap memeriksa publish/admin dan versi; thumbnail lama dirender ulang tanpa migrasi Drive. Builder preview unsaved melalui endpoint admin dengan auth/origin/throttle, validasi PNG/dimensi dan body limit.
- Kartu video kini mengikuti tema frame (hitam/pink/mint) dan menyediakan footer di luar area pose. Setelah folder riil dibuat, `stampVideo` memasang QR folder tersebut pada seluruh durasi MP4. Kedua file selesai sebelum folder dibagikan. File MP4 final yang sama dikembalikan sebagai `videoDataUrl` untuk preview/download; mock tidak membuat QR.
- File utama: `frame-preview.ts`, `print-photo.ts`/`print-layout.ts`, repository thumbnail, endpoint admin preview, builder, `video-design.ts`, compositor, video server/stamping, storage response dan booth. Kontrak API, privasi, arsitektur, operasi, testing, README dan DEPLOY diperbarui, termasuk respons final maksimal sekitar 38 MiB base64 tanpa cache/log body.
- PASS: format, lint, typecheck, production build dan **65 unit/integration tests**. Cakupan meliputi preview identik dengan thumbnail proxy, dimensi preview/final yang sama, placeholder tanpa QR palsu, auth/origin/ukuran/dimensi preview, byte PNG/MP4 respons = file Drive, QR MP4 ketiga tema pada enam titik durasi, pose tetap `1–2–3–1–2–3`, codec/durasi/full decode dan cleanup temp.
- Chromium memverifikasi **24 skenario**: run lengkap menghasilkan 23 PASS dan satu kegagalan preview file baru pada admin; penyebab fetch Blob URL diperbaiki dengan memakai objek File langsung. Run ulang terarah admin + ketiga tema MP4 (4 tes) seluruhnya PASS. Setelah koreksi koordinat viewBox header, screenshot dan decode video dari browser juga PASS. Sembilan viewport kiosk tetap tanpa scroll, timer/retry/reset/admin lifecycle tetap lulus.
- QA visual memeriksa galeri pilih frame, kartu admin, builder preview dan video akhir hitam/pink/mint. Posisi QR PNG disejajarkan pada grid pixel setelah satu regresi scanner pada footer gelap ditemukan; suite final lulus. Artefak hanya media sintetis di `.qa/` ignored. Perubahan belum dideploy dan tidak mengunggah hasil ke Drive riil; foto/video lama di Drive tidak diubah. Proxy thumbnail langsung memperbarui preview setelah deploy tanpa perlu seed ulang untuk tampilan. QR MP4 berlaku pada sesi baru; HP/printer serta sharing Drive riil tetap perlu smoke operator.

## Riwayat koreksi tema seluruh bagian bawah frame

- Koreksi pengguna memperjelas masalah sebenarnya: panel hijau event berbeda dari background badan frame. Perbaikan sebelumnya hanya menghilangkan kotak QR dan belum memenuhi maksud tersebut. Kini seluruh area bawah mengikuti badan frame: Vintage hitam dengan perforasi film, Gingham pola kotak pink dengan border, Mint mint dengan border.
- `starter-artwork.ts` menjadi sumber artwork bersama untuk `build-starter-frames.ts` dan `print-photo.ts`. Tiga PNG demo serta thumbnail dibuat ulang tanpa panel hijau. Snapshot `printLayout.starterStyle` dibatasi enum; guest mengenali seed dari tag atau identitas preset dan mengirim style tersebut. Renderer mengganti seluruh signature lama di bawah slot, sehingga kolase sesi baru dari overlay Drive versi hijau juga diperbaiki tanpa menimpa tiga foto.
- `drive-seed.ts` melakukan upgrade satu kali aset seed bertag ke `artwork:continuous-v2`, mempertahankan ID, memakai revision check dan aset versi lama. Perintah ini belum dijalankan ke Drive riil. Pengelola dapat menjalankan `npm run drive:seed` setelah deploy untuk memperbarui thumbnail/overlay galeri; tidak mengubah foto lama di Drive.
- QA visual PNG sintetis ketiga tema dan hasil browser Vintage sudah diperiksa: seluruh bagian bawah meneruskan badan frame, tanpa panel hijau. PASS: pembuatan aset + validasi alpha, format, lint, typecheck, production build, **57 unit/integration tests** dan **22 E2E Chromium**. Sepuluh tes print/settings memeriksa decode QR, pixel foto utuh, enum style, tidak ada panel hijau pada seed baru maupun input overlay versi lama. E2E khusus Vintage mengunduh PNG, membuktikan pixel area QR hitam dan decode folder yang sama; regresi antrean/admin/timer/retry/sembilan viewport tanpa scroll tetap lulus.
- Perubahan masih lokal; belum deploy atau menjalankan upgrade seed di Drive riil. Tidak memodifikasi foto hasil lama. Scan HP/printer fisik tetap perlu smoke operator sebelum acara; fixture dan screenshot pengujian hanya memakai media sintetis di `.qa/` ignored.

## Riwayat koreksi background QR tanpa kotak pembungkus

- Masukan contoh pengguna memperjelas bahwa kotak krem di belakang simbol QR masih terlihat terpisah. `print-photo.ts` kini memakai warna background frame yang persis sama untuk ruang kosong dan quiet zone QR, tanpa kotak/kartu warna lain. Modul QR putih pada panel gelap dan hitam pada panel terang dipilih berdasarkan kontras luminansi. Tiga foto dan alur kamera langsung tetap sama.
- Regresi menguji decode QR ketiga seed serta warna pixel seluruh area QR (hanya hijau frame dan putih modul), termasuk quiet zone yang sama dengan panel. PASS: format, lint, typecheck, production build, **56 unit/integration tests**, dan **4 E2E terarah** (PNG unduhan/QR folder/timer serta viewport QR 320×568, 390×844, 667×375). Tes pixel awal mendeteksi lokasi QR dari tepi frame; diperbaiki memakai koordinat hasil decoder. Batas waktu tes gambar resolusi penuh dibuat 15 detik setelah dua kasus melewati batas 5 detik ketika build berjalan bersamaan; suite lengkap berikutnya lulus.
- PNG sintetis ketiga tema dan preview browser diperiksa: tidak ada kotak krem/putih pembungkus QR. Tidak melakukan upload Drive riil, deploy, atau uji printer fisik. Pembacaan QR warna terbalik pada perangkat HP/printer acara masih perlu smoke operator. Berlaku pada sesi baru; hasil lama di Drive tidak diubah.

## Riwayat revisi QR menyatu dan akses kamera langsung

- Checkbox konfirmasi guest dihapus sesuai permintaan. Tombol Buka kamera langsung aktif setelah frame siap; izin kamera browser tetap berlaku. Bantuan, landing dan informasi privasi footer disesuaikan. Flag multipart lama dipertahankan untuk kompatibilitas API, bukan bukti checkbox/persetujuan terpisah.
- QR cetak melanjutkan warna dan sisi panel footer frame. Pada tiga seed, panel hijau event diperpanjang dan ujung bawah asli dipindahkan ke bawah QR; foto tidak ditimpa atau digeser. Area tenang QR tetap polos dan kontras agar dapat dipindai. Template tanpa area footer memakai kelanjutan tepi bawah, tanpa menutup foto.
- Snapshot `printLayout` dibatasi dan divalidasi terhadap dimensi kolase. PNG Drive dan preview/download tetap menggunakan byte final yang sama. Alur upload otomatis, mock tanpa QR palsu, serta durasi scan admin tetap berlaku.
- File utama: `src/lib/print-photo.ts`, `print-layout.ts`, `storage/index.ts`, API photos, `booth.tsx`, shared/help/landing, CSS dan helper/tests kamera. Dokumentasi prompt/README/DEPLOY serta kontrak frame/API/privacy/operasi diperbarui.
- Verifikasi PASS: format, lint, typecheck, production build, **56 unit/integration tests** dan **21 E2E Chromium**. Meliputi decode QR ketiga seed, preservasi pixel foto/ujung bawah frame, warna panel menyatu, fallback tanpa footer, layout invalid, byte Drive = preview/download, tombol kamera langsung aktif tanpa checkbox, upload otomatis, retry, timer default/khusus dan sembilan viewport tanpa scroll.
- QA visual memeriksa PNG sintetis ketiga tema serta layar kamera desktop, HP 320×568 dan landscape 667×375, berikut hasil QR. Semua artefak memakai media sintetis di `.qa/` ignored. Tidak melakukan upload Drive riil atau deploy; hasil cetak fisik tetap perlu smoke operator. Revisi berlaku untuk sesi baru, tanpa mengubah PNG lama di Drive atau memerlukan seed ulang.

## Riwayat antrean event — sebelum revisi QR/kamera di atas

- Implementasi alur pilih frame → consent sebelum kamera → capture sesuai slot → kolase natural + video otomatis → QR → reset sesi selesai. Pilihan nuansa/review/retake guest dihilangkan; jeda 500 ms sesudah countdown dipertahankan. Kegagalan encode/upload menjaga hasil dan menyediakan retry/download, tanpa timer reset. Retry memakai video yang telah berhasil dibuat.
- `print-photo.ts`, `storage/index.ts`: membuat folder privat, menambah footer putih terpisah berisi QR folder ke PNG, upload PNG + MP4 lalu share/verify ACL. Response membawa PNG final yang sama persis untuk preview/download. Mock tidak menghasilkan QR/link palsu. Pixel/frame asli tidak ditimpa.
- `kiosk-settings.ts`, `storage/settings.ts`, API `/api/settings`, `/api/admin/settings`, `admin-settings.tsx`: durasi default 15 detik, rentang 5–300 detik, revision check, auth/origin/bounded JSON. Konfigurasi berada di `frames/kiosk-settings.json` privat pada Drive; mock di memori. Penulisan diserialkan dalam proses, bukan database/CAS lintas instance.
- Timer memulai deadline setelah QR dimuat, memeriksa waktu absolut termasuk setelah tab tersembunyi, lalu membersihkan foto/video/QR/consent dan kembali ke galeri. Setting diambil ulang saat frame dipilih untuk sesi baru. File Drive tidak dihapus.
- Verifikasi PASS: 52 unit/integration tests dan 21 E2E Chromium. Cakupan: decode QR cetak, seluruh pixel asli tetap utuh, byte PNG Drive = preview/download, admin settings bertahan setelah reload, auth/origin/batas/revisi, consent sebelum kamera, satu upload otomatis, natural/mirror, MP4 playable enam detik, retry tanpa encode ulang, default timer 15 detik dan durasi khusus lima detik, reset/consent baru, sembilan viewport kiosk tanpa scroll.
- QA menemukan fixture landscape sengaja menyembunyikan preview strip untuk memprioritaskan QR; helper diperbaiki agar menunggu heading hasil yang terlihat. Layout timer landscape dirapikan ke baris tersendiri dan ditambah pemeriksaan overlap instruksi. Tiga tes layout QR portrait/landscape dijalankan ulang sesudah perbaikan — PASS. Screenshot admin, consent, QR, footer PNG, bantuan dan kegagalan upload desktop/HP/landscape diperiksa; semuanya media sintetis di `.qa/` ignored.
- Format/lint/typecheck dan production build PASS. `jsqr` ditambahkan hanya sebagai dev dependency untuk membuktikan hasil PNG bisa dipindai; runtime tidak mendapat library scanner. Dokumentasi PRD/prompt, arsitektur, frame, API, privacy, setup Drive, UX, testing, operasi, video, README dan DEPLOY disesuaikan.
- Tidak menjalankan upload Drive riil atau deploy untuk revisi ini. Tes adapter membuktikan urutan private folder → footer QR → dua file → ACL terverifikasi → respons, tetapi scan HP/Drive riil, printer/kertas serta kamera fisik tetap perlu smoke operator sebelum event. PNG lebih tinggi karena footer; cetak tanpa crop QR (disarankan minimal 25 mm). Response JSON PNG dapat sekitar 16 MiB; jangan cache/log body. Konfigurasi JSON privat tanpa CAS lintas instance tetap ditujukan ke satu operator/proses.

## Countdown sederhana — angka saja

- `self-service.tsx`, `self-service.css`, `booth.tsx`: mengembalikan countdown menjadi angka 3–2–1 ukuran 40–64px, tanpa lingkaran, ajakan pose, centang besar atau lapisan gelap. Badge kamera siap disembunyikan selama capture. Selama jeda 500 ms, tidak ada elemen countdown visual; status aksesibel tetap tersedia.
- Jeda 500 ms dan pemeriksaan pembatalan sebelum capture dipertahankan untuk setiap foto/retake. Regresi pengukuran jeda memakai atribut fase alih-alih teks visual. Dokumentasi diperbarui.
- Verifikasi PASS: format/lint/typecheck, 46 unit/integration tests, tiga E2E kamera dan viewport 320×568/667×375, serta production build. Screenshot countdown diperiksa: preview kamera tetap jelas dan hanya angka kecil di tengah. Tidak melakukan deploy atau upload Drive riil.

## Jeda sesudah countdown

- `booth.tsx`: setelah hitungan 3–2–1, tunggu tambahan 500 ms sebelum mengambil pixel kamera, untuk tiap jepretan dan retake. Guard pembatalan diperiksa lagi setelah jeda sehingga Stop/pergantian tab tetap membatalkan capture.
- `self-service.tsx`, `kiosk.tsx`: tampilkan **Tahan pose!** dengan tanda centang, tanpa menampilkan angka nol; petunjuk bantuan dan operasi diperbarui. Timer tetap berjalan ketika animasi dimatikan. Durasi video hasil tetap enam detik.
- Regresi browser mengukur jeda nyata dari munculnya petunjuk sampai pixel kamera diambil untuk ketiga foto. Fixture kamera cepat mengakomodasi timer tambahan. Verifikasi PASS: 46 unit/integration, empat E2E terkait capture/retake dan viewport kecil, format/lint/typecheck serta production build. Smoke tambahan menekan Stop selama jeda: tidak ada foto terambil dan semua track kamera berhenti. Tidak melakukan upload Drive atau deploy.

## Revisi self-service — panduan interaktif dan animasi

- `landing.tsx`, `gallery.tsx`, `self-service.css`: CTA mulai lebih menonjol, petunjuk singkat, strip ilustrasi melayang, ornamen dan transisi kartu/tahap; identitas Hoya-Hoya Days/KMI dan kiosk satu layar dipertahankan.
- `booth.tsx`, `self-service.tsx`: countdown lingkaran/angka besar, ajakan pose per jepretan, indikator kamera siap, centang thumbnail dan konfeti sekali pada hasil. Timing kamera tiga detik dan video enam detik tidak berubah. Tombol **Foto lagi** meminta konfirmasi; membatalkannya menjaga hasil, menyetujuinya membersihkan sesi browser saja.
- `kiosk.tsx`: bantuan tiga langkah **Cara pakai**, kontrol animasi di memori, native dialog dengan keyboard/Escape/fokus dan dukungan perubahan `prefers-reduced-motion`. Halaman utama tidak bergulir; dialog panjang dapat bergulir di layar pendek. Tidak menambah penyimpanan, audio otomatis, API atau dependency.
- Kontras placeholder kamera diperjelas; status proses tidak lagi menutupi Stop. Hero memenuhi lebar layar besar, link koleksi HP memiliki latar sendiri, dan dialog dipusatkan. Fokus awal dialog berada pada judul agar tidak langsung bergulir ke tombol terakhir; bantuan landscape menggunakan tiga kolom ringkas.
- Verifikasi PASS: format, lint, typecheck, 46 unit/integration tests, 20 E2E Chromium dan production build. Setelah perbaikan akhir dialog/hero, lima regresi browser terkait dijalankan ulang dan PASS, termasuk keyboard/fokus, reduced motion, konfirmasi sesi dan viewport 1920×1080, 320×568, 667×375. Sembilan viewport dalam suite lengkap tetap muat tanpa scroll; fixture QR tidak menyentuh Drive.
- Screenshot hero, kamera, countdown, bantuan, konfirmasi dan hasil/QR desktop/HP/landscape diperiksa; artefak hanya di `.qa/` ignored. README, panduan UI/UX, testing dan operasi diperbarui. Tidak menjalankan deploy atau upload Drive riil untuk perubahan UI ini. Pengujian perangkat kamera fisik dan browser Safari/Firefox tetap memerlukan operator sebelum event.

## Revisi tempo video — 1 → 2 → 3 → 1 → 2 → 3

- Mengganti efek maju–mundur cepat menjadi slideshow maju berulang. Tiga foto ditampilkan satu detik per foto, dua putaran, total enam detik. Layout custom 1–6 foto tetap mengikuti urutan capture, satu detik per pose, total enam detik.
- `slideshowOrder` dan encoder concat memakai durasi satu detik serta filter fps/limit 180 frame eksplisit. Regresi decode memeriksa seluruh 180 frame: masing-masing foto tepat 30 frame pada 30 fps, termasuk batas pergantian detik dan putaran kedua.
- Label UI kini "Preview video" / "Video MP4"; download lokal memakai nama `hoya-hoya-days-kmi-video.mp4`. Endpoint internal dan nama file Drive legacy tetap kompatibel. Dokumentasi video dan API diperbarui; alur folder kolase + video tetap sama.
- Verifikasi PASS: format, lint, typecheck, 46 unit/integration tests, production build dan satu E2E guest (preview/download MP4, edit dan upload mock). Seluruh 180 frame hasil decode sesuai urutan dan durasi satu detik per foto. Tidak melakukan upload Drive riil baru untuk perubahan tempo ini.

## Revisi hasil — kolase PNG + boomerang MP4 dalam folder Drive

- Implementasi `src/lib/boomerang.ts`, `video-server.ts`, dan `POST /api/boomerang`: enam detik MP4 H.264/yuv420p 1080 × 1920, 30 fps, tanpa audio, urutan tiga pose `1 → 2 → 3 → 2 → 1`. Mendukung layout custom 1–6 foto. Pose edit memakai filter/mirror/crop dari renderer bersama; video memakai kartu event orisinal, tidak meregangkan overlay strip.
- `src/components/booth.tsx`: preview PNG/MP4, download kedua format, invalidasi video setelah filter/mirror/retake, persetujuan pemrosesan sementara dan Drive, serta QR/link ke folder sesi. Foto/video/QR tetap Blob/state browser tanpa history, hilang saat refresh. PNG lokal tetap bisa diunduh tanpa server.
- `POST /api/photos` dan adapter storage: validasi tepat satu kolase + satu MP4, folder sesi privat baru, upload dua file sebelum share, validasi URL folder dan ACL folder/anak, rollback best-effort untuk kegagalan parsial. Root/frames/photos induk tidak dipublikasikan. Mock memvalidasi video nyata tanpa menyimpan hasil atau membuat link palsu.
- Encoder dibatasi dua pekerjaan per proses, timeout subprocess, JPEG/video byte limits, decode media, tanpa shell/input URL, OS temp privat dengan cleanup `finally`; tidak ada database. Binary FFmpeg/FFprobe bundled tersedia via npm, dengan override path sistem untuk produksi. File temp dapat tertinggal jika OS crash/kill paksa; prosedur operator didokumentasikan.
- Live Drive memakai media sintetis (blok warna dan PNG bertanda uji, tanpa foto pribadi): satu folder sesi berisi tepat `kolase.png` + `boomerang.mp4` berhasil dibuat; ACL ketiga folder induk tetap privat. Browser context baru tanpa login membuka folder dan melihat kedua file; MP4 berhasil diunduh tanpa autentikasi. Screenshot dan metadata hanya di `.qa/` ignored. Folder uji sukses dibiarkan tersedia untuk pemeriksaan operator; sesi uji gagal dibersihkan secara best-effort.
- Live smoke menemukan propagation delay ACL anak setelah folder dibagikan. `assertPublic` kini melakukan polling terbatas atas ACL sebenarnya sebelum mengembalikan QR, tetap gagal jika izin tidak terverifikasi.
- README, API contract, arsitektur, privacy, setup Drive, testing, operations, `.env.example`, `DEPLOY.md`, dan `docs/13_BOOMERANG.md` diperbarui. Nginx membutuhkan batas body 32 MiB dan timeout 180 detik. Deployment di server pengguna belum dijalankan dari sesi ini.
- Verifikasi: 46 unit/integration tests (5 files), 18 E2E Chromium, format/lint/typecheck dan production build PASS. Sembilan viewport kiosk serta fixture QR portrait/landscape tetap muat tanpa scroll setelah perbaikan toolbar dan spacing. E2E memeriksa pixel pose edit (mirror + warm/B&W), invalidasi cache video, MP4 playable dan multipart PNG + MP4. Smoke pada build produksi juga PASS untuk endpoint encode dan upload pasangan mode mock, tanpa link Drive palsu.
- Saat tab tersembunyi, kamera tetap dihentikan tetapi pekerjaan video/upload mempertahankan status busy sampai selesai agar edit tidak berubah di tengah proses. Regresi browser tambahan PASS memeriksa kontrol edit tetap terkunci ketika encode berjalan. Pemeriksaan akhir OS temp menemukan nol direktori `kmi-boomerang-*` tersisa; `.env.local` dan artefak sintetis `.qa/` tetap ignored Git.

## Dokumentasi deployment server Linux

- Menambahkan `DEPLOY.md` di root: Ubuntu/Debian, user `iot_gateway`, proyek `/home/iot_gateway/Photobooth`, Next.js `0.0.0.0:3005`, service systemd dan site Nginx bernama `kmi-photobooth`, domain `booth.todays.id`, DNS/HTTPS, pengujian operator, pembaruan dan troubleshooting.
- Contoh tidak memuat credential asli. Next.js memuat `.env.local` sendiri untuk mempertahankan escaping hash; systemd menggunakan path Node aktual yang ditemukan saat instalasi. Asumsi Nginx satu server dijelaskan beserta variasi proxy terpisah.
- Perubahan hanya dokumentasi; formatter dan pemeriksaan whitespace dijalankan. Tidak mengubah environment/aplikasi dan tidak menjalankan perintah deployment pada server remote. Verifikasi service, DNS, firewall, sertifikat dan smoke event tetap dilakukan operator di server.

## Perbaikan login admin — hash environment dan password enam karakter

- Diagnosis lokal: hash Argon2id dan session secret tersedia, tetapi `$` pada hash di `.env.local` belum di-escape sehingga Next.js melakukan ekspansi variabel dan merusak nilai saat memuat environment. Hash lama diperbaiki tanpa mengganti password operator atau konfigurasi Drive; nilai secret tidak dicetak.
- `scripts/local-env.ts` meng-escape literal `$`; `scripts/env.ts` memakai loader `@next/env` agar perilaku CLI sama dengan server. `scripts/admin-hash.ts` menerima minimal enam karakter, menyimpan hash langsung ke `.env.local`, membuat session secret bila belum valid, dan mempertahankan session secret valid yang sudah ada. Tidak ada kredensial default.
- `src/components/admin.tsx`: petunjuk konfigurasi yang sebelumnya selalu tampil diganti dengan instruksi login biasa. Error autentikasi aktual tetap berasal dari API server. README, template environment dan panduan setup/deployment disesuaikan.
- Regresi menguji password enam karakter melalui CLI → file environment → loader Next.js → verifikasi Argon2id dan API login signed-cookie; password di bawah enam karakter ditolak tanpa mengubah file. Pengujian browser memakai credential fixture terpisah dari akun operator.
- Folder build E2E `.next-e2e` diisolasi dari server dev operator agar tes tidak berebut lock `.next/dev`; folder tersebut diabaikan Git, formatter dan linter. Loader environment E2E dilewati karena seluruh konfigurasi disuplai oleh fixture, sehingga `.env.local` operator tidak bercampur atau mengubah hash test.
- Verifikasi: 35 unit/integration tests PASS; satu E2E Chromium admin PASS (login enam karakter, builder tiga slot, publish/unpublish/archive/logout); format, lint, typecheck dan production build PASS. Smoke konfigurasi pada server lokal mengembalikan `401 INVALID_CREDENTIALS` untuk password uji yang sengaja salah, bukan error konfigurasi. Login dengan password asli tetap perlu dicoba operator; password tersebut tidak diminta atau ditampilkan.
- Catatan dependency audit pada instalasi `@next/env`: npm melaporkan 16 high-severity findings pada dependency tree; audit dependency menyeluruh belum ditangani dalam perbaikan login ini.

## Setup Drive operator — terhubung dan live smoke PASS

- `.env.local` dibuat dari template dengan random admin session secret; file diperiksa ignored Git, secret tidak dicetak. Setelah OAuth/folder valid, mode diubah menjadi `google-drive`.
- Browser Google Cloud dapat dibaca. Identitas OAuth “Hoya-Hoya Days Photobooth” dibuat setelah persetujuan operator untuk Google API Services User Data Policy. Client web dengan callback `http://localhost:3847/oauth2callback` dibuat setelah konfirmasi operator; JSON diunduh lokal, Client ID/Secret diimpor ke `.env.local` tanpa dicetak. Akun operator terdaftar sebagai satu test user.
- Script setup mendukung `drive:configure` untuk JSON client web dan `--save-env` pada auth/bootstrap. Output credential disimpan atomik ke `.env.local`; test memeriksa preservasi konfigurasi dan penolakan newline injection.
- Operator menyelesaikan autentikasi/persetujuan Google sendiri; callback OAuth PASS dan refresh token tersimpan. `drive:bootstrap -- --save-env` membuat tiga folder privat, `drive:seed` mengimpor/publish tiga frame event dengan masing-masing tiga slot. Aplikasi localhost kini memakai penyimpanan Drive riil.
- Live smoke melalui browser aplikasi PASS: synthetic camera → 3 captures → review → consent → satu upload PNG final → QR Drive asli. Browser context baru tanpa akun Google berhasil membuka viewer hasil. Verifikasi API Drive: hanya satu PNG di photos, resolusi 1200×2826, ACL `anyone:reader` hanya pada file final; root/frames/photos tetap privat. Tidak ada raw captures yang diunggah.
- File uji sintetis tetap tersedia di folder photos agar operator bisa memeriksa; screenshot hasil/anonymous viewer dan metadata uji disimpan di `.qa/` (ignored). Tidak memakai foto pribadi atau referensi.
- Script setup: format/lint/typecheck, 34 unit/integration tests (4 files) dan production build PASS. Pengujian E2E mock sebelumnya 18 PASS; live smoke ini menambah bukti Drive riil.
- Batas operasional: OAuth masih External/Testing; token dapat kedaluwarsa dalam tujuh hari. Sebelum acara jangka panjang, lengkapi Branding lalu publishing Production sesuai kebijakan Google dan lakukan OAuth ulang bila diperlukan. Password admin operator masih perlu ditetapkan lewat `admin:hash`; setup Drive tidak mengarang password admin.

## Revisi — Hoya-Hoya Days, Kalbe Morinaga Indonesia

- `src/lib/event.ts`: identitas publik event terpusat. Header/footer, metadata browser, favicon kamera orisinal, landing dan copy booth diperbarui; nama file download `hoya-hoya-days-kmi.png`.
- `src/app/event.css`: palet acara hijau/putih, biru gelap dan aksen merah, judul event besar, tipografi serta ornamen foto. Palet merupakan interpretasi acara, bukan klaim brand guideline resmi; nama perusahaan ditampilkan sebagai teks, tanpa meniru logo. Referensi konteks perusahaan: [Kalbe CSR](https://kalbecsr.id/en/read/78/kalbe-morinaga-indonesias-commitment-to-the-highest-product-safety-and-quality-for-indonesian-children/).
- Builder aset deterministik menambahkan identitas event pada header/footer ketiga PNG dan thumbnail. Letak/dimensi tiga slot serta PNG sumber dipertahankan; ukuran teks menyesuaikan ruang footer Vintage yang pendek. Validasi dimensi/alpha PASS. Overlay/preview tetap identik dengan PNG final.
- Screenshot desktop/HP dan ketiga preview frame diperiksa. Sembilan viewport kiosk tetap satu layar. Semua foto berasal dari kamera; kartu frame tetap dapat diklik langsung.
- README mencatat lokasi konfigurasi identitas dan langkah pembaruan frame Drive yang sudah diimpor; tidak menjalankan mutasi Google Drive riil.
- Verifikasi akhir: format/lint/typecheck, 33 unit/integration, 18 E2E dan production build PASS. Setelah penyempurnaan header/footer frame, 4 tes booth (termasuk metadata, capture/retake, pixel export dan error upload) serta 33 unit/integration dijalankan ulang — PASS.
- Server produksi mock diperbarui di localhost:3000. Smoke desktop 1920×1080 dan HP 390×844 PASS: judul/nama perusahaan benar, landing tanpa scroll, klik gambar frame menuju kamera, tanpa picker galeri, tiga aset frame event dapat dimuat. Screenshot produksi tersimpan di `.qa/hoya-hoya-production-*.png`.

## Revisi — pilih gambar frame dan kamera saja

- `gallery.tsx`: seluruh gambar/kartu menjadi tombol native di booth dan link native di landing, dengan nama aksesibel, fokus keyboard dan disabled selama memuat overlay. Panah hanya dekorasi.
- `booth.tsx`, `kiosk.css`: menghapus picker dan handler upload foto galeri; memperbesar tiga kotak preview jepretan serta merapikan kontrol portrait/landscape. Pesan kegagalan kamera menjelaskan izin/HTTPS dan retry. Upload final ke Drive dan upload overlay admin tetap tersedia.
- Mengganti fixture galeri E2E dengan synthetic camera stream; regresi pixel export, retake, consent, QR test-only dan sembilan viewport tetap diuji. Satu test memakai countdown asli tiga detik.
- README dan panduan operasional/spec terkait diperbarui mengikuti permintaan kamera saja, menggantikan fallback galeri pada spesifikasi awal.
- Verifikasi: lint/typecheck, 33 unit/integration, 18 E2E, format dan build PASS. Sembilan viewport 320×568 hingga 1920×1080 tetap muat tanpa scroll. Screenshot kamera desktop/HP telah diperiksa: preview lebih besar dan kontrol rapi.
- Server produksi localhost diperbarui dalam mode mock. Smoke PASS: klik gambar frame dari landing langsung ke tahap kamera, pilih frame via Enter, tidak ada input foto galeri, preview jepretan lebih besar, halaman tidak scroll.

## Revisi — tiga foto per sesi bawaan

- Ketiga frame aktif kini memakai tepat 3 slot. Jumlah countdown/capture/retake mengikuti manifest tanpa hardcode jumlah foto di kamera.
- `scripts/build-starter-frames.ts`: build deterministik dari atlas PNG asli yang tetap disimpan. Pink/Vintage menghilangkan satu baris utuh beserta lubang keempat, mempertahankan header/footer; Mint memakai tiga slot vertikal dengan header/footer sumber dan panel vektor berkode. Semua output lolos validasi dimensi/alpha.
- Manifest aktif dan thumbnail diperbarui, resolusi Pink 1200×2826, Vintage 1000×2486, Mint 1200×2700; sumber manifest disimpan di `original-layouts.json` untuk rebuild.
- `drive:seed` mendukung penggantian seed lama melalui archive setelah varian baru berhasil dipublish. Tidak menjalankan operasi Drive riil tanpa credential/operator setup.
- Test kamera, gallery, retake, pixel export, admin builder dan kiosk diubah mengikuti tiga foto. Hasil: 33 unit/integration tests dan 18 E2E PASS; lint/typecheck/build PASS. Sembilan viewport kiosk tetap muat tanpa scroll.
- Server produksi localhost diperbarui. Smoke: seluruh tiga frame publik memiliki tiga slot, upload tiga foto langsung mencapai review dengan tiga tombol retake, dan halaman 390×844 tetap tanpa scroll — PASS.

## Revisi — tampilan kiosk tanpa scroll

- Permintaan lanjutan: halaman publik dan seluruh tahap booth muat satu viewport untuk pemakaian bergantian; responsive portrait/landscape.
- `src/app/kiosk.css`, `src/components/landing.tsx`, `src/components/kiosk.tsx`, public pages: shell `100dvh`, panel Beranda/Cara main/Koleksi lewat navigasi, footer ringkas dengan dialog privasi yang dapat dibuka via keyboard.
- `src/components/gallery.tsx`: pagination 3 frame per halaman desktop/landscape, 2 pada HP portrait, filter tema melalui select. Koleksi besar tidak memperpanjang halaman.
- `src/components/booth.tsx`: area kamera/preview mengikuti sisa tinggi layar; review dibagi panel Edit foto dan Simpan & bagikan; consent dan download tetap tersedia. Pesan error dapat dibuka lengkap lewat Detail tanpa menggeser layout.
- Halaman admin mempertahankan layout operasionalnya; aturan kiosk dibatasi ke halaman guest.
- Codebase-memory list/coverage tools tidak tersedia (Transport closed); pemeriksaan source dilakukan langsung pada file terkait. Membaca panduan page/searchParams Next.js lokal sebelum perubahan routing panel.
- QA selesai: 18/18 E2E PASS. Sembilan viewport: 1920×1080, 1366×768, 1024×768, 768×1024, 390×844, 360×640, 320×568, 844×390 dan 667×375. Seluruh tahap diuji melalui actual scroll dimensions, batas area kerja dan bounding box kontrol agar tombol tidak sekadar tersembunyi oleh overflow.
- Panel QR diperiksa pada 320×568, 390×844 dan 667×375 menggunakan response fixture khusus test, tanpa upload/link Drive live. QR minimal 192 px. Frame enam foto, pagination dan resize orientasi juga PASS.
- Regresi admin, kamera/countdown, retake, crop/mirror/filter, pixel preview/export, consent, mock upload, refresh dan kegagalan upload tetap PASS. Unit/integrasi 32/32, format/lint/typecheck/build PASS.
- Indikator development Next.js dinonaktifkan melalui konfigurasi resmi karena menutupi tombol footer pada layar kecil. Server produksi lokal diperbarui setelah build, tetap dalam mode mock.

## Fase 1 — Spesifikasi dan scaffold

- Membaca AGENTS.md, CODEX_PROMPT.md, seluruh docs/01–12, README, manifest seed dan panduan referensi.
- Repository awal hanya build kit; belum memiliki aplikasi atau Git metadata. Tidak ada kredensial Drive.
- Menambahkan scaffold Next.js App Router, TypeScript strict, Tailwind, ESLint, Prettier, Vitest.
- Implementasi diarahkan ke Node server lokal sesuai repository; tidak membuat deployment eksternal.
- Codebase memory belum memiliki index proyek ini; inventaris file dibaca langsung. Tidak ada kode lama untuk ditelusuri.
- PowerShell memblokir npm.ps1; menggunakan npm.cmd tanpa mengubah execution policy.

## Status

- Implementasi P0 selesai; seluruh quality gates otomatis lulus (rincian di bawah).
- Live Drive smoke telah dijalankan pada 18 November 2026 dengan gambar sintetis — PASS; rincian setup dan batas Testing di bagian teratas.

## Fase 2–4 — Implementasi berjalan

- `src/app`, `src/components`: landing orisinal mint/cream, gallery kategori, booth berurutan, countdown 3 detik, pemilihan kamera, fallback galeri, retake per slot/all, mirror, filter, preview/export canvas, local download, consent dan hasil demo/QR Drive.
- `src/lib/schema.ts`, `auth.ts`, `uploads.ts`: schema bersama, signed JWT HttpOnly admin, Argon2id, origin/CSRF, throttle best-effort, streaming body limit dan Sharp MIME/dimensi/alpha validation.
- `src/lib/storage`: adapter mock in-memory memakai ketiga manifest/aset asli; adapter Drive OAuth server-side, JSON per frame, aset immutable, revisi, rollback, ACL check dan cleanup foto gagal sharing.
- `src/app/api`: seluruh rute publik, login/logout/session, CRUD frame, publish/unpublish dan proxy aset terbatas.
- Admin server protected, dashboard, PNG upload, slot drag/resize, keyboard nudge, koordinat numeric, reorder, crop/radius, placeholder preview, save draft dan publish.
- `scripts`: admin hash dengan input disembunyikan, OAuth loopback dengan state, bootstrap folder private idempotent, seed manifest lokal menjadi metadata Drive.
- `npm.cmd run typecheck` — PASS pada implementasi awal; pengecekan ulang setelah test/fix menyusul.
- Dependency install berhasil; audit dan lint sedang diperiksa.

## Fase 5–6 — Integrasi dan QA

- `npm.cmd run lint` dan `npm.cmd run typecheck` — PASS setelah memperbaiki effect fetch dan tipe fixture.
- `npm.cmd test` — PASS, 32 tests di 3 file (schema, geometri/filter/retake, session/origin/throttle, upload/alpha, storage/Drive ACL/resumable retry, Route Handlers, komponen).
- `npm.cmd run build` — PASS Next.js 16.4.6, seluruh rute halaman/API, tanpa konfigurasi Drive.
- Browser E2E: admin create/draft/publish/unpublish/archive/logout PASS; guest gallery/retake/export/mock refresh PASS; fake camera 4 countdown + stop tracks + permission denial PASS; mobile 390 px tanpa clipping PASS.
- Menambahkan pixel test preview/export: crop/mirror/B&W dan dimensi PNG 1200×3600 PASS; memperbaiki titik fixture border yang kebetulan putih untuk memastikan overlay tidak ikut filter. Suite final 5/5 PASS.
- Foto test seluruhnya ilustrasi/warna sintetis; screenshot QA di `.qa/` (ignored). Gambar reference tidak disalin ke produk.
- Drive file >5 MiB menggunakan OAuth resumable session. File ID diprealokasi untuk retry dalam request; metadata write dengan hasil tidak pasti mempertahankan aset agar tidak membuat referensi rusak.
- `npm audit` awal menemukan 7 moderate transitif dev minimatch. Override patched 11.0.8; audit sesudah install: **0 vulnerabilities**. ESLint 9 diperlukan peer range plugin React.
- README telah ditulis ulang untuk aplikasi aktual; env disesuaikan. Dokumentasi awal dirapikan oleh formatter tanpa mengubah spesifikasi.

## Hasil final quality gates

| Perintah                   | Hasil                                                                |
| -------------------------- | -------------------------------------------------------------------- |
| `npm.cmd install`          | PASS; package-lock.json tersedia                                     |
| `npm.cmd run format:check` | PASS                                                                 |
| `npm.cmd run lint`         | PASS, tanpa error/warning ESLint                                     |
| `npm.cmd run typecheck`    | PASS, TypeScript strict                                              |
| `npm.cmd test`             | PASS, 33 tests / 3 files                                             |
| `npm.cmd run test:e2e`     | PASS, 18 tests Chromium (termasuk kiosk responsive)                  |
| `npm.cmd run build`        | PASS, production build tanpa credential                              |
| `npm.cmd audit`            | PASS, 0 vulnerabilities                                              |
| `npm.cmd run admin:hash`   | PASS, stdin test-only; hash/secret output disembunyikan pada laporan |

E2E menguji login server dan redirect admin, PNG upload, empat slot via controls + drag/nudge, preview ilustrasi, draft/publish/unpublish/archive/logout, gallery publik, fallback foto, retake individual mempertahankan slot lain, download PNG, consent, demo tanpa QR, hilangnya state setelah refresh, kamera sintetis empat countdown, track stop, permission denied, dan mobile tanpa horizontal overflow. Pixel test memverifikasi crop/cover, mirror, B&W, overlay berwarna, PNG 1200×3600, kesamaan pixel preview/export dan upload gagal tetap dapat di-download. Overlay refetch diblokir selama guest test untuk membuktikan snapshot blob lokal digunakan hingga export.

## Production smoke lokal

- Menjalankan `npm.cmd start -- --hostname 127.0.0.1` dengan `STORAGE_MODE=mock` pada port 3000.
- HTTP homepage 200, CSP/nosniff headers, listing 3 seed dan seluruh PNG overlay 200, admin page redirect 307 ke login, admin API tanpa sesi 401, mutasi foto tanpa Origin 403 — PASS.
- Browser bundle tidak memiliki accessor secret env atau hash password. Nama variabel ADMIN pada petunjuk setup login adalah teks informasional, bukan nilai secret.
- Server demo dibiarkan berjalan di `http://localhost:3000`; tidak ada kredensial admin default atau koneksi Drive riil.

## Pengujian manual yang masih memerlukan operator

- Kredensial Google tidak diberikan: OAuth consent, refresh token, bootstrap/seed Drive riil, file JSON/PNG/WebP lintas restart, kapasitas akun dan kebijakan sharing belum diuji live.
- Verifikasi ACL via API sudah dikodekan dan diuji dengan test doubles; link viewer/QR pada HP incognito **belum** diklaim berhasil live. Ikuti `docs/05_GOOGLE_DRIVE_SETUP.md` sebelum event.
- Kamera fisik iOS Safari, Android Chrome, Firefox dan event Wi-Fi perlu smoke test perangkat nyata. Browser automated menggunakan Chromium dan kamera sintetis.

## Keputusan dan batas implementasi

- Tidak ada DB, ORM, Redis, session store eksternal, analytics atau persistent guest storage. Adapter mock hanya memori; tidak menyimpan foto final.
- Semua credential berasal dari environment. Hanya `.env.example` berada di repository; tidak membuat `.env.local`, token, atau password default.
- Real Drive menyimpan satu JSON per UUID frame, PNG versioned dan thumbnail WebP private; hanya satu final foto yang diberi anyone-reader. Aset versi lama tetap disimpan (maks. 100 histori per frame), cleanup manual.
- Delete adalah archive aman. Save draft memerlukan PNG awal tetapi boleh tanpa slot; publish membutuhkan 1–6 slot valid dan alpha yang sesuai.
- Listing/proxy no-store dipilih untuk visibilitas publish/unpublish langsung; tidak memakai TTL cache awal dokumen.
- Single operator MVP. `expectedRevision` bukan atomic CAS lintas server. Throttle in-memory bukan rate limit global; trusted proxy/WAF tetap tanggung jawab deployment.
- ID upload diprealokasi dan retry 429/5xx maksimal 3 attempts dalam request yang sama. Retry manual setelah respons hilang/restart bisa membuat duplikat; tidak menjanjikan exact-once.
- Logout menghapus cookie; token salinan yang dicuri berlaku sampai expiry. Rotasi session secret mencabut seluruh sesi.
- Resolusi ekspor mengikuti PNG asli: Pink 1200×3600, Vintage 1000×3200, Mint 1200×2100. Tidak merekayasa ulang aset seed.
- Batas foto 12 MiB, overlay 8 MiB, 30 MP; deployment ditujukan ke Node server HTTPS dengan payload/memory yang memadai. Tidak membuat deployment eksternal.
