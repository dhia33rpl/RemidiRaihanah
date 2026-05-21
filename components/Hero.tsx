import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="
        min-h-screen
        flex items-center justify-center
        px-6 py-16
        bg:slate-950
      "
    >
      <div
        className="
          max-w-6xl
          w-full
          grid md:grid-cols-2
          gap-14
          items-center
        "
      >
        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">
          <p
            className="
              inline-block
              px-4 py-2
              rounded-full
              bg-cyan-500/10
              text-cyan-400
              text-sm
              border border-cyan-500/20
              mb-6
            "
          >
            ✨ Personal Portfolio
          </p>

          <h1
            className="
              text-5xl md:text-7xl
              font-black
              leading-tight
              text-white
            "
          >
            Halo, Aku <span className="text-cyan-400">Raihanah</span>
          </h1>

          <h2
            className="
              text-2xl md:text-3xl
              text-slate-950
              mt-4
              font-semibold
            "
          >
            Frontend Developer
          </h2>

          <p
            className="
              mt-6
              text-slate-950
              text-lg
              leading-8
              max-w-2xl
            "
          >
            Aku suka membuat website modern, responsive, dan interaktif
            menggunakan Next.js serta Tailwind CSS. Sebagian hidup dihabiskan
            memperbaiki bug yang ternyata cuma typo satu huruf.
          </p>

         {/* BUTTON */}
          <div className="flex gap-4 mt-8 justify-center md:justify-start">

            <Link href="/project">
              <button
                className="
                  bg-cyan-500
                  hover:bg-cyan-400
                  text-white
                  px-8 py-4
                  rounded-2xl
                  font-semibold
                  transition-all duration-300
                  hover:scale-105
                "
              >
                My Projects
              </button>
            </Link>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <Image
            src="/image.jpeg"
            alt="profile"
            width={320}
            height={320}
            className="
              rounded-full
              object-cover
              w-[320px]
              h-[320px]
              border-4 border-cyan-400
            "
          />
        </div>
      </div>
    </section>
  );
}
