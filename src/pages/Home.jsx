import sekolahImg from "../assets/home/home1.jpg";

export default function Home() {
  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-4">Selamat Datang Di SDN 4 BAJULMATI</h2>
      <p className="text-lg max-w-2xl mx-auto text-center">
        SDN 4 Bajulmati adalah sekolah dasar yang berkomitmen untuk membentuk generasi yang cerdas, berkarakter, dan berprestasi.
      </p>
      <img
        src={sekolahImg}
        alt="Sekolah"
        className="mt -6 rounded-lg shadow-lg mx-auto"
      />
    </div>
  )
}