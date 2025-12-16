import { Link } from "react-router-dom";

export default function Berita() {
  const beritaList = [
    {
      id: 1,
      judul: "Pengumuman Penerimaan Siswa Baru",
      tanggal: "1 Juni 2025",
      ringkas: "Pendaftaran siswa baru SDN 4 Bajulmati akan dibuka mulai 1 Juni 2025...",
      isi: "Pendaftaran siswa baru dibuka mulai 1 Juni 2025. Calon peserta didik diharapkan membawa fotokopi akta kelahiran, kartu keluarga, dan pas foto ukuran 3x4 sebanyak 2 lembar. Informasi lengkap dapat dilihat di papan pengumuman sekolah atau menghubungi panitia PSB.",
    },
    {
      id: 2,
      judul: "Lomba Kebersihan Kelas",
      tanggal: "15 Agustus 2025",
      ringkas: "Dalam rangka HUT RI ke-80, sekolah akan mengadakan lomba kebersihan kelas...",
      isi: "Lomba kebersihan kelas akan diadakan pada 15 Agustus 2025. Penilaian meliputi kerapian, kebersihan, dan kreativitas dekorasi kelas. Hadiah menarik telah disiapkan untuk para pemenang. Semua siswa diharapkan ikut menjaga kebersihan lingkungan sekolah.",
    },
    {
      id: 3,
      judul: "Bakti Sosial ke Panti Asuhan",
      tanggal: "12 November 2025",
      ringkas: "Sekolah mengadakan kegiatan bakti sosial dengan mengunjungi panti asuhan setempat...",
      isi: "Sebagai bentuk kepedulian sosial, SDN 4 Bajulmati akan melaksanakan kegiatan bakti sosial pada tanggal 12 November 2025 di Panti Asuhan Bahagia. Siswa kelas 5 dan 6 akan membawa donasi berupa sembako, pakaian layak pakai, dan alat tulis.",
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-green-700">
        Berita & Pengumuman
      </h2>

      <div className="space-y-6">
        {beritaList.map((berita) => (
          <div
            key={berita.id}
            className="p-5 bg-white border-l-4 border-green-500 rounded-md shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-green-700">
              {berita.judul}
            </h3>
            <p className="text-sm text-gray-500 mb-2">{berita.tanggal}</p>
            <p className="text-gray-700 mb-3">{berita.ringkas}</p>
            <Link
              to={`/berita/${berita.id}`}
              className="text-blue-600 font-medium hover:underline"
            >
              Baca selengkapnya →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
