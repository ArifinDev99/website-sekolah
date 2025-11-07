export default function Kontak() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Kontak Kami</h2>
      <p className="mb-2">Alamat: Jl.PB Sudirman No.73,Badolan, Bajulmati, Kec. Wongsorejo</p>
      <p className="mb-4">Email: info@sdncontoh.sch.id</p>

      <div className="w-full h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.534134464888!2d114.38146107500663!3d-7.943623692080579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd13ba82fd31ce1%3A0x69dfddf8c55f8b4!2sSDN%204%20Bajulmati!5e0!3m2!1sid!2sid!4v1756271582568!5m2!1sid!2sid"
          className="w-full h-full rounded-lg shadow-lg"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
