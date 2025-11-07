export default function Berita() {
  const beritaList = [
    {
      judul: "Pengumuman Penerimaan Siswa Baru",
      tanggal: "1 Juni 2025",
      isi: "Pendaftaran siswa baru dibuka mulai 1 Juni 2025. Syarat dan ketentuan dapat dilihat di papan pengumuman sekolah atau website resmi.",
    },
    {
      judul: "Lomba Kebersihan Kelas",
      tanggal: "15 Agustus 2025",
      isi: "Dalam rangka memperingati HUT RI ke-80, sekolah akan mengadakan lomba kebersihan kelas. Seluruh siswa diharapkan berpartisipasi aktif.",
    },
    {
      judul: "Workshop Guru",
      tanggal: "20 Juli 2025",
      isi: "Para guru akan mengikuti workshop peningkatan kompetensi pembelajaran berbasis digital untuk meningkatkan kualitas pembelajaran.",
    },
    {
      judul: "Kegiatan Pramuka",
      tanggal: "10 September 2025",
      isi: "Kegiatan pramuka akan dilaksanakan setiap hari Sabtu. Siswa diharapkan hadir dengan perlengkapan lengkap.",
    },
    {
      judul: "Peringatan Hari Kartini",
      tanggal: "21 April 2025",
      isi: "Sekolah akan mengadakan lomba pidato, baca puisi, dan fashion show bertemakan perjuangan Kartini.",
    },
    {
      judul: "Ujian Tengah Semester",
      tanggal: "5 Oktober 2025",
      isi: "Pelaksanaan Ujian Tengah Semester (UTS) akan dimulai pada 5 Oktober. Siswa diharapkan belajar dengan sungguh-sungguh.",
    },
    {
      judul: "Bakti Sosial",
      tanggal: "12 November 2025",
      isi: "Sekolah akan mengadakan kegiatan bakti sosial ke panti asuhan dengan melibatkan seluruh siswa kelas 5 dan 6.",
    },
    {
      judul: "Latihan Paduan Suara",
      tanggal: "Setiap Jumat",
      isi: "Latihan paduan suara akan dilakukan setiap hari Jumat pukul 14.00 WIB di aula sekolah.",
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-green-700">
        Berita & Pengumuman
      </h2>

      <div className="space-y-4">
        {beritaList.map((berita, index) => (
          <div
            key={index}
            className="p-5 bg-white border-l-4 border-green-500 rounded-md shadow hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold text-green-700">
              {berita.judul}
            </h3>
            <p className="text-sm text-gray-500 mb-2">{berita.tanggal}</p>
            <p className="text-gray-700">{berita.isi}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
