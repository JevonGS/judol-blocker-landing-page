import { Link } from "react-router-dom";

export default function TermsOfService() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10 pb-6 border-b border-slate-200">
        <span className="text-xs font-extrabold tracking-widest text-[#f03d4e] uppercase">
          Legal Dokumen
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
          Ketentuan Layanan – Judol Blocker
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          <span className="font-semibold text-slate-700">Terakhir Diperbarui:</span> 7 Desember 2026
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
          Dengan mengunduh, memasang, atau menggunakan ekstensi browser Judol Blocker, Anda
          menyatakan telah membaca, memahami, dan menyetujui untuk terikat oleh Ketentuan Layanan
          berikut ini. Jika Anda tidak menyetujui ketentuan ini, harap hentikan penggunaan dan
          hapus ekstensi dari browser Anda.
        </p>
      </div>

      <div className="space-y-8 text-slate-600 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            1. Deskripsi Layanan
          </h2>
          <p>
            Judol Blocker adalah ekstensi browser gratis yang bertujuan membantu pengguna
            mendeteksi dan memblokir akses ke situs web perjudian online (judol) menggunakan
            kombinasi daftar blokir/izin lokal, sinkronisasi berkala dengan server, serta
            klasifikasi AI otomatis untuk situs yang belum dikenali.
          </p>
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            2. Penggunaan yang Diizinkan
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Layanan ini disediakan untuk keperluan perlindungan pribadi, keluarga, maupun
              edukasi dalam menciptakan pengalaman berselancar yang lebih aman dari judi online.
            </li>
            <li>
              Anda dapat mengaktifkan atau menonaktifkan perlindungan kapan saja melalui tombol
              toggle pada popup ekstensi.
            </li>
            <li>
              Anda tidak diperbolehkan menyalahgunakan ekstensi, memodifikasi secara ilegal,
              mengganggu kinerja server API, atau mengirimkan laporan situs palsu secara sengaja.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            3. Fitur Laporan Situs (Whitelist &amp; Blacklist)
          </h2>
          <p>
            Melalui tombol <strong>&quot;Ini bukan judi&quot;</strong> dan{" "}
            <strong>&quot;Ini adalah judi&quot;</strong>, Anda dapat membantu meningkatkan akurasi
            pemblokiran. Laporan yang dikirimkan akan ditinjau terlebih dahulu sebelum masuk ke
            daftar global. Pengembang berhak menerima atau menolak laporan berdasarkan hasil
            verifikasi.
          </p>
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            4. Privasi dan Penanganan Data
          </h2>
          <p>
            Penggunaan data oleh Judol Blocker diatur sepenuhnya dalam{" "}
            <Link to="/privacy-policy" className="text-[#f03d4e] font-semibold hover:underline">
              Kebijakan Privasi
            </Link>{" "}
            kami. Dengan menggunakan ekstensi ini, Anda menyetujui pemrosesan data teknis minimal
            yang dijelaskan di dalam dokumen tersebut.
          </p>
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            5. Penafian dan Batasan Tanggung Jawab
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Layanan ini disediakan sebagaimana adanya (<em>as is</em>) tanpa jaminan apa pun
              terkait ketersediaan layanan tanpa gangguan atau akurasi sempurna.
            </li>
            <li>
              Meskipun daftar blokir dan model AI kami terus diperbarui, kami tidak menjamin
              pemblokiran 100% terhadap seluruh situs judi online baru yang muncul di internet,
              maupun tidak menjamin terbebas sepenuhnya dari kesalahan blokir (<em>false-positive</em>).
            </li>
            <li>
              Pengembang tidak bertanggung jawab atas kerugian langsung maupun tidak langsung yang
              timbul akibat penggunaan atau ketidakmampuan menggunakan ekstensi ini.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            6. Perubahan Layanan dan Ketentuan
          </h2>
          <p>
            Kami dapat memperbarui, menambah, atau menghentikan fitur ekstensi serta merevisi
            Ketentuan Layanan ini sewaktu-waktu. Versi terbaru akan selalu tersedia di halaman ini
            beserta tanggal pembaruan terakhir.
          </p>
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            7. Kontak
          </h2>
          <p>
            Jika Anda memiliki pertanyaan terkait Ketentuan Layanan ini, silakan hubungi pengembang
            melalui kontak dukungan yang tercantum pada halaman toko ekstensi.
          </p>
        </section>
      </div>
    </div>
  );
}
