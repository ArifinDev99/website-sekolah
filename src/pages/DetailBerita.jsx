import { useParams, Link } from "react-router-dom";

export default function DetailBerita() {
  const { id } = useParams();

  const beritaList = [
    {
      id: 1,
      judul: "Pengumuman Penerimaan Siswa Baru",
      tanggal: "1 Juni 2025",
      isi: "Pendaftaran siswa baru dibuka mulai 1 Juni 2025. Calon peserta didik diharapkan membawa fotokopi akta kelahiran, kartu keluarga, dan pas foto ukuran 3x4 sebanyak 2 lembar. Informasi lengkap dapat dilihat di papan pengumuman sekolah atau menghubungi panitia PSB.",
    },
    {
      id: 2,
      judul: "Lomba Kebersihan Kelas",
      tanggal: "15 Agustus 2025",
      isi: "Lomba kebersihan kelas akan diadakan pada 15 Agustus 2025. Penilaian meliputi kerapian, kebersihan, dan kreativitas dekorasi kelas. Hadiah menarik telah disiapkan untuk para pemenang. Semua siswa diharapkan ikut menjaga kebersihan lingkungan sekolah.",
    },
    {
      id: 3,
      judul: "Bakti Sosial ke Panti Asuhan",
      tanggal: "12 November 2025",
      isi: "Sebagai bentuk kepedulian sosial, SDN 4 Bajulmati akan melaksanakan kegiatan bakti sosial pada tanggal 12 November 2025 di Panti Asuhan Bahagia. Siswa kelas 5 dan 6 akan membawa donasi berupa sembako, pakaian layak pakai, dan alat tulis.",
    },
  ];

  const berita = beritaList.find((item) => item.id === parseInt(id));

  if (!berita) {
    return (
      <div className="p-6 text-center text-red-600">
        <p>Berita tidak ditemukan.</p>
        <Link to="/berita" className="text-blue-600 hover:underline">
          ← Kembali ke daftar berita
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-green-700">{berita.judul}</h2>
      <p className="text-sm text-gray-500 mb-4">{berita.tanggal}</p>
      <p className="text-gray-700 leading-relaxed">{berita.isi}</p>

      <div className="mt-6">
        <Link to="/berita" className="text-blue-600 hover:underline">
          ← Kembali ke daftar berita
        </Link>
      </div>
    </div>
  );
}
