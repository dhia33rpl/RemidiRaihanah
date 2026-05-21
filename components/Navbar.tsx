"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menus = [
    {
      name: "About",
      link: "/about",
    },
    {
      name: "Projects",
      link: "/project",
    },
  ];

  return (
    <>
      {/* BUTTON MOBILE */}
      <button
        onClick={() => setOpen(true)}
        className="
          fixed top-5 left-5 z-50
          md:hidden
          bg-slate-900
          text-white
          px-3 py-2
          rounded-lg
          border border-slate-700
        "
      >
        ☰
      </button>

      {/* SIDEBAR */}
      <aside
        className={`
          fixed top-0 left-0
          h-screen w-[260px]
          bg-slate-950
          border-r border-slate-700
          p-6 z-50
          transition-all duration-300

          ${open ? "translate-x-0" : "-translate-x-full"}

          md:translate-x-0
        `}
      >
        {/* CLOSE MOBILE */}
        <div className="flex justify-end md:hidden">
          <button
            onClick={() => setOpen(false)}
            className="
              text-white
              text-2xl
            "
          >
            ✕
          </button>
        </div>

        {/* LOGO */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-cyan-400">
            Jejee.dev
          </h1>

          <p className="text-slate-400 text-sm mt-2">
            Frontend Developer
          </p>
        </div>

        {/* MENU */}
        <nav className="flex flex-col gap-4">

          {menus.map((menu, index) => (
            <Link
              key={index}
              href={menu.link}
              onClick={() => setOpen(false)}
              className="
                flex items-center gap-3
                p-3 rounded-xl
                text-slate-200
                hover:bg-cyan-500
                hover:text-white
                transition-all duration-300
              "
            >
              <span className="font-medium">
                {menu.name}
              </span>
            </Link>
          ))}

        </nav>

        {/* FOOTER */}
        <div className="absolute bottom-8 left-6">
          <p className="text-slate-500 text-sm">
            © 2026 Jejee.dev
          </p>
        </div>
      </aside>

      {/* OVERLAY MOBILE */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="
            fixed inset-0
            bg-black/50
            z-40
            md:hidden
          "
        />
      )}
    </>
  );
}