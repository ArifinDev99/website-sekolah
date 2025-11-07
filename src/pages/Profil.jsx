import sekolahImg from "../assets/profil/p1.jpg"; // pastikan nama file sesuai

export default function Profil() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Foto Sekolah */}
      <div className="flex justify-center mb-6">
        <img
          src={sekolahImg}
          alt="Foto Sekolah"
          className="w-40 h-40 object-cover rounded-lg shadow"
        />
      </div>

      {/* Judul */}
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
        Profil Sekolah
      </h2>

      {/* Sejarah */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-xl font-semibold mb-2 text-blue-600">Sejarah</h3>
        <p className="text-gray-700 leading-relaxed">
          SDN 4 Bajulmati berdiri sejak tahun 1980 dengan tujuan memberikan
          pendidikan dasar berkualitas bagi anak-anak di lingkungan sekitar.
          Seiring perkembangan zaman, sekolah ini terus berkembang baik dari
          segi sarana prasarana maupun kualitas pendidikannya.
        </p>
      </div>

      {/* Visi & Misi */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold mb-2 text-blue-600">Visi</h3>
          <p className="text-gray-700 leading-relaxed">
            Mewujudkan sekolah unggul yang menghasilkan peserta didik
            berakhlak mulia, cerdas, dan berwawasan global.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold mb-2 text-blue-600">Misi</h3>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed">
            <li>Meningkatkan mutu pendidikan yang berkualitas.</li>
            <li>Menanamkan nilai-nilai karakter dan moral.</li>
            <li>Mengembangkan potensi siswa secara optimal.</li>
            <li>Meningkatkan keterampilan dalam bidang teknologi.</li>
            <li>Membangun kerjasama dengan orang tua dan masyarakat.</li>
          </ul>
        </div>
      </div>

      {/* Prestasi */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-xl font-semibold mb-2 text-blue-600">Prestasi</h3>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed">
          <li>Juara 1 Lomba Cerdas Cermat Tingkat Kecamatan (2022).</li>
          <li>Juara Umum Olimpiade Matematika SD Kabupaten (2023).</li>
          <li>Juara 2 Lomba Kebersihan dan Keindahan Sekolah (2021).</li>
        </ul>
      </div>

      {/* Fasilitas */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold mb-2 text-blue-600">Fasilitas</h3>
        <div className="grid md:grid-cols-2 gap-4 text-gray-700">
          <ul className="list-disc pl-6">
            <li>6 Ruang Kelas</li>
            <li>2 Ruang kantor dan 1 ruangan dapur</li>
            <li>Perpustakaan</li>
            <li>Laboratorium Komputer</li>
          </ul>
          <ul className="list-disc pl-6">
            <li>Lapangan Olahraga</li>
            <li>Mushola</li>
            <li>Ruang UKS</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
