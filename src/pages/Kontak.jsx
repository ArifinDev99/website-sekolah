// src/pages/Kontak.jsx
export default function Kontak() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
        Kontak Kami
      </h2>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="md:flex md:gap-6">
          {/* Informasi singkat */}
          <div className="md:w-1/2">
            <h3 className="text-xl font-semibold mb-2">Informasi Sekolah</h3>
            <p className="text-gray-700 mb-2">
              <strong>Alamat:</strong> Jl. PB Sudirman No.73, Badolan, Bajulmati, Kec. Wongsorejo
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Email:</strong> info@sdn4bajulmati.sch.id
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Telepon:</strong> (0333) 123456
            </p>
            <p className="text-gray-700">
              <strong>Jam Operasional:</strong> Senin–Jumat, 07.00–14.00 WIB
            </p>
          </div>

          {/* Kontak cepat */}
          <div className="md:w-1/2 mt-6 md:mt-0">
            <h3 className="text-xl font-semibold mb-2">Kontak Cepat</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">📞</div>
                <div>
                  <div className="text-sm text-gray-600">Sekolah</div>
                  <div className="font-medium">(0333) 123456</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">✉️</div>
                <div>
                  <div className="text-sm text-gray-600">Email</div>
                  <div className="font-medium">info@sdn4bajulmati.sch.id</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-700 font-bold">🕒</div>
                <div>
                  <div className="text-sm text-gray-600">Jam</div>
                  <div className="font-medium">07.00 - 14.00 WIB</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-4 border-b">
          <h4 className="font-semibold text-gray-800">Lokasi Sekolah</h4>
          <p className="text-sm text-gray-600">SDN 4 Bajulmati — buka peta untuk rute dan petunjuk arah.</p>
        </div>

        <div className="w-full h-80">
          <iframe
            title="Lokasi SDN 4 Bajulmati"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.534134464888!2d114.38146107500663!3d-7.943623692080579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd13ba82fd31ce1%3A0x69dfddf8c55f8b4!2sSDN%204%20Bajulmati!5e0!3m2!1sid!2sid!4v1756271582568!5m2!1sid!2sid"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
