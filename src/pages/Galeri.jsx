import { useState } from "react";

export default function Galeri() {
  // Import semua file gambar dalam folder assets/galeri
  const images = import.meta.glob("../assets/galeri/*.{jpg,jpeg,png}", { eager: true });

  // Ambil URL gambar dari hasil import
  const imageList = Object.values(images).map((img) => img.default);

  const [currentIndex, setCurrentIndex] = useState(null);

  const handleClose = () => setCurrentIndex(null);
  const handlePrev = (e) => {
    e.stopPropagation(); // biar tidak menutup modal
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : imageList.length - 1));
  };
  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev < imageList.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Galeri Foto</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {imageList.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Foto ${index + 1}`}
            className="rounded-lg shadow cursor-pointer hover:scale-105 transition-transform duration-300"
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      {/* Modal */}
      {currentIndex !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={handleClose}
        >
          <div className="relative flex items-center">
            {/* Tombol Prev */}
            <button
              onClick={handlePrev}
              className="absolute left-[-3rem] text-white text-3xl font-bold px-4 py-2"
            >
              ❮
            </button>

            <img
              src={imageList[currentIndex]}
              alt={`Foto ${currentIndex + 1}`}
              className="max-w-full max-h-screen rounded-lg shadow-lg"
            />

            {/* Tombol Next */}
            <button
              onClick={handleNext}
              className="absolute right-[-3rem] text-white text-3xl font-bold px-4 py-2"
            >
              ❯
            </button>

            {/* Tombol Close */}
            <button
              className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full shadow text-black"
              onClick={handleClose}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

