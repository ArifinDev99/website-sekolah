import sekolahImg from "../assets/home/home1.jpg";

export default function Home() {
  return (
    <div className="p-6 max-w-6xl mx-auto text-center">
      {/* === Bagian Atas: 3 Card Utama (Tentang, Kegiatan, Program) === */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">Tentang Kami</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            SDN 4 Bajulmati merupakan sekolah dasar yang berorientasi pada pembelajaran aktif, kreatif, dan menyenangkan bagi seluruh siswa.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-green-600 mb-2">Kegiatan Unggulan</h3>
          <ul className="text-gray-700 text-sm text-left list-disc pl-5 leading-relaxed">
            <li>Kegiatan Setiap Hari Senin Pagi Melakukan Upacara Bendera</li>
            <li>Setiap Pagi Hari Juga Melakukan Aktivitas Senam Pagi</li>
            <li>Pada Hari Jumat kita Melakukan Sholat Dhuha Dan Istigosah Serta Uang Amal</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-600 mb-2">Program Sekolah</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Kami memiliki berbagai program pembelajaran berbasis karakter, lingkungan, dan teknologi untuk mendukung potensi siswa.
          </p>
        </div>
      </div>

      {/* === Judul dan Gambar Utama === */}
      <h2 className="text-3xl font-bold mb-4 text-blue-700">
        Selamat Datang di SDN 4 Bajulmati
      </h2>
      <p className="text-lg max-w-2xl mx-auto text-gray-700 mb-6">
        Bersama kami, mari wujudkan generasi penerus bangsa yang berakhlak, berilmu, dan berprestasi tinggi dalam suasana belajar yang menyenangkan.
      </p>
      <img
        src={sekolahImg}
        alt="Sekolah"
        className="mt-4 rounded-2xl shadow-lg mx-auto w-full max-w-4xl"
      />

      {/* === Bagian Bawah: 2 Card Tambahan (Ekstrakurikuler & Nilai Sekolah) === */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="bg-blue-50 rounded-xl shadow p-6 text-left">
          <h3 className="text-xl font-semibold text-blue-700 mb-3">
            Ekstrakurikuler
          </h3>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed text-sm">
            <li>Pramuka</li>
            <li>Drumband</li>
            <li>Menari & Seni Musik</li>
            <li>Olahraga dan Pencak Silat</li>
            <li>Kelompok Pecinta Alam Sekolah</li>
          </ul>
        </div>

        <div className="bg-green-50 rounded-xl shadow p-6 text-left">
          <h3 className="text-xl font-semibold text-green-700 mb-3">
            Nilai-Nilai Sekolah
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            SDN 4 Bajulmati menjunjung tinggi nilai kejujuran, tanggung jawab,
            kerja sama, serta kepedulian terhadap sesama dan lingkungan.
            Setiap siswa dibimbing untuk tumbuh menjadi pribadi yang disiplin
            dan berkarakter.
          </p>
        </div>
      </div>

      {/* === Tambahan Penutup === */}
      <div className="mt-10 bg-yellow-50 rounded-xl shadow p-6">
        <h3 className="text-xl font-semibold text-yellow-700 mb-3">Motivasi Kami</h3>
        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
          “Setiap anak memiliki potensi besar untuk bersinar.  
          Tugas kami di SDN 4 Bajulmati adalah membantu mereka menemukan
          dan mengembangkan cahaya itu melalui pendidikan yang bermakna.”
        </p>
      </div>
    </div>
  );
}
