"use client";

import { FaPhoneAlt, FaEnvelope, FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";

export default function Home() {
  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => setExpanded(!expanded);

  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className="bg-gray-700 min-h-screen flex flex-col items-center py-16 px-4 gap-8 font-sans">

        {/* Card Utama */}
        <div className="bg-gray-800 rounded-xl p-8 max-w-4xl w-full text-white shadow-lg flex flex-col md:flex-row items-center gap-6">
          <img
            src="/profile.png"
            alt="Widi Nugroho"
            className="w-40 h-40 rounded-full object-cover shadow-md"
          />
          <div className="flex-1 text-center md:text-left">
<h1 className="text-3xl md:text-5xl font-bold font-poppins">
  WIDI <span className="text-blue-400">SURYO</span> NUGROHO
</h1>


            <p className="mt-4 text-lg md:text-xl leading-relaxed" >
              {expanded ? (
                <>
                 Saya merupakan mahasiswa Teknik Informatika
Universitas Sebelas Maret yang memiliki
ketertarikan mendalam terhadap perancangan
dan pengembangan sistem berbasis web. Saya
senang memahami bagaimana sebuah website
bekerja mulai dari alur sistem, segmentasi
pengguna, perancangan layout dan warna, hingga
pengalaman interaksi pengguna.
Dalam pengembangan, saya sering
menggunakan React.js untuk bagian frontend dan
CodeIgniter 4 untuk backend. Saya menikmati
proses menerjemahkan kebutuhan pengguna
menjadi sistem yang fungsional dan efisien.
Selain kemampuan teknis, saya juga memiliki
kepekaan visual dari pengalaman di bidang
fotografi dan videografi, yang membantu saya
menciptakan tampilan antarmuka yang menarik
dan mudah digunakan.
Saya dapat bekerja baik secara individu maupun
dalam tim, serta terbuka untuk mempelajari
berbagai tools dan teknologi baru yang relevan
dengan perkembangan dunia digital maupun
kebutuhan proyek yang saya kerjakan.
                </>
              ) : (
                <>
                  Saya merupakan mahasiswa Teknik Informatika Universitas Sebelas Maret yang memiliki
                  ketertarikan mendalam terhadap perancangan dan pengembangan sistem berbasis web...
                </>
              )}
            </p>

            <button
              onClick={toggleExpanded}
              className="mt-2 text-blue-400 font-semibold hover:underline" style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {expanded ? "Tampilkan Lebih Sedikit" : "Selengkapnya ..."}
            </button>
          </div>
        </div>

        {/* Section Portofolio */}
        <div className="flex flex-col items-center max-w-4xl w-full gap-4">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-2"
            style={{
              fontFamily: 'Poppins, sans-serif',
              textShadow: '0 0 10px rgba(255,255,255,0.6)'
            }}
          >
            Portofolio
          </h2>

          <div className="flex flex-wrap justify-center md:justify-start gap-6 w-full" >

            {/* Projek */}
            <Link href="/projek" className="flex flex-col items-center justify-center px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#3b82f6] shadow-[0_0_12px_#3b82f6]">
              <span className="text-lg font-semibold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>Projek</span>
              <span className="text-sm text-white/80 mt-1 text-center">Kumpulan projek web & konten video</span>
            </Link>

            {/* Sertifikat */}
            <Link href="/sertifikat" className="flex flex-col items-center justify-center px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#22c55e] shadow-[0_0_12px_#22c55e]">
              <span className="text-lg font-semibold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>Sertifikat</span>
              <span className="text-sm text-white/80 mt-1 text-center">Sertifikasi yang telah didapatkan</span>
            </Link>

            {/* Lomba & Kompetensi */}
            <Link href="/lomba-kompetensi" className="flex flex-col items-center justify-center px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#a855f7] shadow-[0_0_12px_#a855f7]">
              <span className="text-lg font-semibold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>Lomba & Kompetensi</span>
              <span className="text-sm text-white/80 mt-1 text-center">Prestasi & perlombaan yang diikuti</span>
            </Link>

            {/* Organisasi */}
            <Link href="/organisasi" className="flex flex-col items-center justify-center px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#eab308] shadow-[0_0_12px_#eab308]">
              <span className="text-lg font-semibold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>Organisasi</span>
              <span className="text-sm text-white/80 mt-1 text-center">Pengalaman berorganisasi</span>
            </Link>

          </div>
        </div>

        {/* Kontak & Medsos */}
        <div className="flex flex-col items-center max-w-4xl w-full gap-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-2"
            style={{
              fontFamily: 'Poppins, sans-serif',
              textShadow: '0 0 10px rgba(255,255,255,0.6)'
            }}
          >
            Kontak & Media Sosial
          </h2>

<div className="flex flex-wrap justify-center md:justify-start gap-6 w-full">

  <a
    href="https://wa.me/6285727609498"
    className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#25D366] shadow-[0_0_12px_#25D366]"
  >
    <FaWhatsapp className="text-[#25D366] text-2xl" />
    <span className="text-lg font-semibold">WhatsApp</span>
  </a>

  <a
    href="mailto:collabswithwidi@gmail.com"
    className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#EA4335] shadow-[0_0_12px_#EA4335]"
  >
    <FaEnvelope className="text-[#EA4335] text-2xl" />
    <span className="text-lg font-semibold">Gmail</span>
  </a>

  <a
    href="https://www.instagram.com/widingr23"
    className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#ec4899] shadow-[0_0_12px_#ec4899]"
  >
    <FaInstagram className="text-pink-400 text-2xl" />
    <span className="text-lg font-semibold">Instagram</span>
  </a>

  <a
    href="https://www.linkedin.com/in/widi-suryo-nugroho-a607632a2/"
    className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#93c5fd] shadow-[0_0_12px_#93c5fd]"
  >
    <FaLinkedin className="text-blue-300 text-2xl" />
    <span className="text-lg font-semibold">LinkedIn</span>
  </a>

  <a
    href="https://github.com/WidiNug23"
    className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_#ffffff] shadow-[0_0_12px_#ffffff]"
  >
    <FaGithub className="text-white text-2xl" />
    <span className="text-lg font-semibold">Github</span>
  </a>

</div>


          {/* Section: Tools */}
<div className="flex flex-col items-center max-w-4xl w-full gap-4 mt-8">
  <h2
    className="text-3xl md:text-4xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.6)] mb-2"
    style={{ fontFamily: 'Poppins, sans-serif' }}
  >
    Tools
  </h2>

  <div className="flex flex-wrap justify-center md:justify-start gap-6 w-full" style={{ fontFamily: 'Poppins, sans-serif' }}>
    {[
      { name: "Canon M50", shadow: "#3b82f6", logo: "https://image.similarpng.com/file/similarpng/original-picture/2020/06/Logo-canon-transparent-PNG.png" },
      { name: "CapCut", shadow: "#ffffffff", logo: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/capcut-icon.png" },
      { name: "Canva", shadow: "#187cf6ff", logo: "https://freelogopng.com/images/all_img/1656733807canva-icon-png.png" },
      { name: "Visual Studio Code", shadow: "#60a5fa", logo: "https://chris-ayers.com/assets/images/vscode-logo.png" },
      { name: "HTML", shadow: "#f59e0b", logo: "https://icones.pro/wp-content/uploads/2021/05/icone-html-orange.png" },
      { name: "CSS", shadow: "#3b82f6", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg" },
      { name: "JavaScript", shadow: "#facc15", logo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
      { name: "Python", shadow: "#3b82f6", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" },
      { name: "PHP", shadow: "#6e41aa", logo: "https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg" },
      { name: "React JS", shadow: "#61dafb", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
      { name: "CodeIgniter", shadow: "#DD4814", logo: "https://cdn.iconscout.com/icon/free/png-256/free-codeigniter-logo-icon-svg-download-png-1579761.png?f=webp" },
      { name: "Next JS", shadow: "#ffffffff", logo: "https://logo.svgcdn.com/devicon/nextjs-original.png" },
      { name: "Golang", shadow: "#00ADD8", logo: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/go-programming-language-icon.png" },
    ].map((tool) => (
      <div
        key={tool.name}
        className={`flex items-center gap-3 px-6 py-4 rounded-2xl bg-gray-800 transition-all duration-300 transform hover:scale-105`}
        style={{
          boxShadow: `0 0 12px ${tool.shadow}`,
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.boxShadow = `0 0 12px ${tool.shadow}, 0 0 30px ${tool.shadow}`)
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.boxShadow = `0 0 12px ${tool.shadow}`)
        }
      >
        <img
          src={tool.logo}
          alt={tool.name}
          className="w-8 h-8 object-contain"
        />
        <span className="text-lg font-semibold text-white">{tool.name}</span>
      </div>
    ))}
  </div>
</div>


        </div>

      </main>
    </>
  );
}
