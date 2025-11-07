import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex flex-wrap items-center justify-between">
      <h1 className="text-2xl font-bold">SDN 4 BAJULMATI</h1>
      <div className="flex flex-wrap gap-4">
        <Link to="/" className="hover:underline">Beranda</Link>
        <Link to="/profil" className="hover:underline">Profil</Link>
        <Link to="/berita" className="hover:underline">Berita</Link>
        <Link to="/galeri" className="hover:underline">Galeri</Link>
        <Link to="/kontak" className="hover:underline">Kontak</Link>
      </div>
    </nav>
  );
}
