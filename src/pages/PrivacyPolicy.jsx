export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10 pb-6 border-b border-slate-200">
        <span className="text-xs font-extrabold tracking-widest text-[#f03d4e] uppercase">
          Legal Dokumen
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
          Kebijakan Privasi – Judol Blocker
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          <span className="font-semibold text-slate-700">Terakhir Diperbarui:</span> 7 Desember 2026
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
          Judol Blocker adalah ekstensi browser yang dirancang untuk mendeteksi dan memblokir
          situs judi online. Kebijakan Privasi ini menjelaskan secara akurat data apa yang diproses
          oleh ekstensi, bagaimana data tersebut digunakan, dan bagaimana data disimpan.
        </p>
      </div>

      <div className="space-y-8 text-slate-600 text-sm sm:text-base leading-relaxed">
        {/* 1. Data yang Diproses */}
        <section className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            1. Data yang Diproses oleh Ekstensi
          </h2>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
              a. URL Situs yang Dikunjungi (untuk Situs Tidak Dikenal)
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Ketika Anda mengunjungi sebuah halaman web, ekstensi pertama-tama memeriksa daftar
                izin lokal (<code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">whitelist</code>),
                daftar blokir lokal (<code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">blacklist</code>),
                serta pengecualian lokal sementara yang tersimpan di perangkat Anda.
              </li>
              <li>
                Hanya jika domain situs <strong>tidak</strong> ditemukan dalam daftar lokal
                tersebut, ekstensi akan mengirimkan URL yang dikunjungi (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">window.location.href</code>
                ) melalui HTTPS ke API backend kami (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-emerald-700 text-sm break-all">
                  https://judol-blocker-angga-laksanas-projects.vercel.app/api/analyze
                </code>
                ) untuk klasifikasi AI otomatis guna menentukan apakah situs tersebut merupakan
                situs judi online.
              </li>
              <li>
                Ekstensi <strong>tidak</strong> membaca atau mengunggah teks, gambar, maupun input
                formulir dari tab browser Anda.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
              b. Laporan Situs yang Dikirim Pengguna
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Jika Anda mengklik <strong>&quot;Ini bukan judi&quot;</strong> (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">whitelist</code>
                ) atau <strong>&quot;Ini adalah judi&quot;</strong> (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">blacklist</code>
                ) pada popup ekstensi, ekstensi akan mengirimkan nama domain situs yang telah
                dinormalisasi (<code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">host</code>)
                dan jenis laporan yang Anda pilih (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">whitelist</code>
                {" "}atau{" "}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">blacklist</code>
                ) ke API backend kami (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-emerald-700 text-sm">/api/pending</code>
                ) untuk ditinjau.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
              c. Penyimpanan Lokal Browser (
              <code className="bg-slate-100 px-1.5 py-0.5 rounded text-emerald-700 text-sm sm:text-base">
                chrome.storage.local
              </code>
              )
            </h3>
            <p className="mb-2">Ekstensi menyimpan data berikut secara lokal di browser Anda:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Daftar <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">blacklist</code>
                {" "}dan{" "}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">whitelist</code>
                {" "}global hasil sinkronisasi dari{" "}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-emerald-700 text-sm">/api/sync</code>
                {" "}(disinkronkan saat instalasi, saat browser dibuka, saat popup dibuka, dan setiap 24 jam).
              </li>
              <li>
                Status aktif/nonaktif perlindungan Anda (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">isActive</code>
                ).
              </li>
              <li>
                Pengecualian situs lokal sementara (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">userOverrides</code>
                ), yang secara otomatis direset pada setiap sinkronisasi.
              </li>
              <li>
                Catatan duplikasi laporan lokal (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">reportedSites</code>
                ) untuk mencegah pengiriman beberapa laporan untuk domain yang sama dari browser Anda.
              </li>
              <li>
                Penghitung lokal (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">blockedCount</code>
                ) dan waktu sinkronisasi terakhir (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 text-sm">lastSynced</code>
                ).
              </li>
            </ul>
            <p className="mt-3">
              Penyimpanan lokal ini terisolasi di dalam ekstensi dan tidak dibagikan kepada situs web.
            </p>
          </div>
        </section>

        {/* 2. Data yang Tidak Kami Kumpulkan */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            2. Data yang Tidak Kami Kumpulkan
          </h2>
          <p className="mb-2">
            Judol Blocker <strong>tidak</strong> mengumpulkan, menyimpan, atau mengirimkan:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Informasi identitas pribadi (seperti nama, alamat email, nomor telepon, atau ID akun).
            </li>
            <li>
              Kata sandi, token autentikasi, atau informasi keuangan/pembayaran.
            </li>
            <li>
              Komunikasi pribadi (email, chat, pesan).
            </li>
            <li>
              Data GPS atau lokasi perangkat.
            </li>
            <li>
              Ketikan keyboard, pergerakan mouse, atau analitik penjelajahan yang tidak terkait.
            </li>
          </ul>
        </section>

        {/* 3. Bagaimana Data Digunakan */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            3. Bagaimana Data Digunakan
          </h2>
          <p className="mb-2">
            Data yang diproses oleh Judol Blocker digunakan secara ketat untuk tujuan tunggal
            ekstensi dalam mendeteksi dan memblokir situs judi online:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Mengklasifikasikan URL yang tidak dikenal sebagai situs judi atau bukan judi.</li>
            <li>Memelihara dan menyinkronkan daftar blokir dan daftar izin global.</li>
            <li>
              Meninjau laporan salah blokir (<em>false-positive</em>) dan situs judi lolos (
              <em>false-negative</em>) yang dikirimkan oleh pengguna.
            </li>
          </ul>
        </section>

        {/* 4. Pembagian Data */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            4. Pembagian Data dan Pengungkapan kepada Pihak Ketiga
          </h2>
          <p>
            Kami <strong>tidak</strong> menjual, menyewakan, memperdagangkan, atau mentransfer data
            pengguna kepada pihak ketiga untuk keperluan iklan, pemasaran, analitik, kelayakan
            kredit, peminjaman, maupun tujuan apa pun yang tidak terkait dengan tujuan tunggal Judol
            Blocker.
          </p>
        </section>

        {/* 5. Keamanan */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            5. Keamanan
          </h2>
          <p>
            Seluruh komunikasi antara ekstensi dan API backend kami (
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-emerald-700 text-sm break-all">
              https://judol-blocker-angga-laksanas-projects.vercel.app
            </code>
            ) dienkripsi selama transit menggunakan HTTPS.
          </p>
        </section>

        {/* 6. Perubahan Kebijakan */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            6. Perubahan pada Kebijakan Privasi Ini
          </h2>
          <p>
            Apabila penanganan data pada ekstensi berubah di versi mendatang, Kebijakan Privasi ini
            akan diperbarui sesuai perubahan tersebut beserta revisi tanggal &quot;Terakhir
            Diperbarui&quot;.
          </p>
        </section>

        {/* 7. Kontak */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            7. Kontak
          </h2>
          <p>
            Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi pengembang
            melalui kontak dukungan yang tercantum pada halaman toko ekstensi.
          </p>
        </section>
      </div>
    </div>
  );
}
