export default function ProjectsPage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">My Projects</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-slate-800 text-white p-5 rounded-xl">
          <h2 className="text-2xl font-semibold">E-Commerce</h2>

          <p className="text-gray-400 mt-2">
            Website toko online modern menggunakan Next.js.
          </p>
        </div>

        <div className="bg-slate-800 text-white p-5 rounded-xl">
          <h2 className="text-2xl font-semibold">PDAM</h2>

          <p className="text-gray-400 mt-2">
            Website tugas sekolah PDAM menggunakakn Next.js.
          </p>
        </div>

        <div className="bg-slate-800 text-white p-5 rounded-xl">
          <h2 className="text-2xl font-semibold">PawCare</h2>

          <p className="text-gray-400 mt-2">
            Website seperti Halodoc untuk konsultasi kesehatan hewan peliharaan. Dibuat menggunakan Next.js.
          </p>
        </div>
      </div>
    </div>
  );
}
