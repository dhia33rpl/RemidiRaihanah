import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Jejee Profile",
  description: "Personal Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white">

        <Navbar />

        {/* CONTENT */}
        <main className="md:ml-[260px] p-6 min-h-screen">
          {children}
        </main>

        <div className="md:ml-[260px]">
          <Footer />
        </div>

      </body>
    </html>
  );
}