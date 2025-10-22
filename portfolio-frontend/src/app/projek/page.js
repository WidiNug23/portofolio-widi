"use client";

import { useEffect, useState, useRef } from "react";

export default function ProjekPage() {
  const [projek, setProjek] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [modalVideoID, setModalVideoID] = useState(null);
  const [currentSlide, setCurrentSlide] = useState({});
  const [lightbox, setLightbox] = useState({ isOpen: false, projekID: null, imgIndex: 0 });

  const carouselRefs = useRef({});

  useEffect(() => {
    fetch("http://localhost:8080/api/projek")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat data projek");
        return res.json();
      })
      .then((data) => setProjek(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalVideoID || lightbox.isOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [modalVideoID, lightbox.isOpen]);

  const toggleExpand = (id) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const extractYouTubeID = (url) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const closeModal = () => setModalVideoID(null);

  // Auto-slide di halaman utama
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const newSlide = { ...prev };
        projek.forEach((p) => {
          let imagesArray = [];
          try {
            imagesArray = p.images ? JSON.parse(p.images) : [];
          } catch {
            imagesArray = [];
          }
          if (imagesArray.length > 0) {
            newSlide[p.id] = (prev[p.id] ?? 0) + 1;
            if (newSlide[p.id] >= imagesArray.length) newSlide[p.id] = 0;
          }
        });
        return newSlide;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [projek]);

  const openLightbox = (projekID, imgIndex) => {
    setLightbox({ isOpen: true, projekID, imgIndex });
  };

  const closeLightbox = () => {
    setLightbox({ isOpen: false, projekID: null, imgIndex: 0 });
  };

  const navigateLightbox = (direction) => {
    const currentProj = projek.find((p) => p.id === lightbox.projekID);
    if (!currentProj) return;
    let imagesArray = [];
    try {
      imagesArray = currentProj.images ? JSON.parse(currentProj.images) : [];
    } catch {
      imagesArray = [];
    }
    let newIndex = lightbox.imgIndex + direction;
    if (newIndex < 0) newIndex = imagesArray.length - 1;
    if (newIndex >= imagesArray.length) newIndex = 0;
    setLightbox((prev) => ({ ...prev, imgIndex: newIndex }));
  };

  return (
    <main className="p-8 bg-gray-950 min-h-screen text-gray-100 font-poppins">
      <div className="text-center mb-8">
  <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white drop-shadow-lg" style={{ textShadow: '0 0 10px #0066ff, 0 0 20px #00ffff' }}>
    List Projek
  </h1>
  <p className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl leading-relaxed">
    Saat ini, projek yang saya kerjakan mencakup <span className="text-blue-400 font-semibold">website development</span>, <span className="text-blue-400 font-semibold">videografi</span>, dan <span className="text-blue-400 font-semibold">fotografi</span>.
  </p>
</div>

      {projek.length === 0 ? (
        <p className="text-center text-gray-400">Memuat data projek...</p>
      ) : (
        <div className="flex flex-col gap-10">
          {projek.map((p) => {
            const isExpanded = expanded[p.id];
            const textToShow = isExpanded
              ? p.deskripsi
              : p.deskripsi?.length > 250
              ? p.deskripsi.substring(0, 250) + "..."
              : p.deskripsi;

            const youtubeID = p.link_demo ? extractYouTubeID(p.link_demo) : null;

            let imagesArray = [];
            try {
              imagesArray = p.images ? JSON.parse(p.images) : [];
            } catch {
              imagesArray = [];
            }

            const slideIndex = currentSlide[p.id] ?? 0;

            return (
              <div key={p.id} className="relative group">
                <div className="neon-border rounded-2xl p-[2px]">
                  <div className="relative bg-gray-900 rounded-2xl p-6 flex flex-col md:flex-row md:items-start gap-6 transition-transform duration-500 group-hover:scale-[1.02] group-hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]">
                    <div className="flex-1 min-w-0">
                      <h2 className="text-2xl font-bold text-white mb-3 break-words" style={{ textShadow: '0 0 2px #004dc0ff, 0 0 20px #06b4b4ff' }}>
                        {p.judul}
                      </h2>

                      <p className="text-gray-300 mb-3 break-words leading-relaxed whitespace-pre-line">
                        {textToShow}
                      </p>

                      {p.deskripsi?.length > 250 && (
                        <button
                          onClick={() => toggleExpand(p.id)}
                          className="text-blue-400 hover:underline mb-4"
                        >
                          {isExpanded ? "Sembunyikan" : "Selengkapnya"}
                        </button>
                      )}

                      {p.link_demo ? (
                        <a
                          href={p.link_demo}
                          target="_blank"
                          rel="noreferrer"
                          className="block text-blue-400 font-medium hover:underline mb-2"
                        >
                          🔗 Lihat Demo
                        </a>
                      ) : (
                        <p className="text-gray-500 mb-2 italic">Tidak ada link demo</p>
                      )}

                      {p.link_github ? (
                        <a
                          href={p.link_github}
                          target="_blank"
                          rel="noreferrer"
                          className="block text-blue-400 font-medium hover:underline mb-4"
                        >
                          💻 Repositori GitHub
                        </a>
                      ) : (
                        <p className="text-gray-500 mb-4 italic">Tidak ada link GitHub</p>
                      )}

                      {p.pdf_file ? (
                        <a
                          href={`http://localhost:8080/uploads/${p.pdf_file}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition mb-4"
                        >
                          📄 Lihat PDF
                        </a>
                      ) : (
                        <p className="text-gray-500 italic">Tidak ada file PDF</p>
                      )}
                    </div>

                    <div className="w-full md:w-[400px] lg:w-[450px] flex flex-col gap-4">
                      {youtubeID && (
  <div
    className="relative w-full h-56 cursor-pointer rounded-xl overflow-hidden"
    onClick={() => setModalVideoID(youtubeID)}
  >
    {/* Thumbnail video */}
    <img
      src={`https://img.youtube.com/vi/${youtubeID}/hqdefault.jpg`}
      alt={`Thumbnail ${p.judul}`}
      className="object-cover w-full h-full rounded-xl transition-transform duration-300 hover:scale-105"
    />
    {/* Logo YouTube di tengah */}
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg"
      alt="YouTube Logo"
      className="absolute top-1/2 left-1/2 w-12 h-12 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
    />
  </div>
)}


                      {p.pdf_file && (
                        <div className="border border-gray-700 rounded-xl overflow-hidden shadow-inner bg-gray-950">
                          <object
                            data={`http://localhost:8080/uploads/${p.pdf_file}`}
                            type="application/pdf"
                            width="100%"
                            height="300px"
                          >
                            <p className="text-center text-gray-500 p-2">
                              Tidak dapat menampilkan PDF.{" "}
                              <a
                                href={`http://localhost:8080/uploads/${p.pdf_file}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-400 underline"
                              >
                                Klik di sini
                              </a>
                            </p>
                          </object>
                        </div>
                      )}

                      {imagesArray.length > 0 && (
                        <div className="mt-2">
                          <div className="overflow-hidden relative rounded-lg">
                            <div
                              className="flex transition-transform duration-700"
                              style={{
                                transform: `translateX(-${slideIndex * 100}%)`,
                              }}
                              ref={(el) =>
                                (carouselRefs.current[p.id] = el)
                              }
                            >
                              {imagesArray.map((img, idx) => (
                                <img
                                  key={idx}
                                  src={`http://localhost:8080/uploads/${img}`}
                                  alt={`Gambar ${idx + 1}`}
                                  className="w-full h-64 object-cover flex-shrink-0 cursor-pointer"
                                  onClick={() => openLightbox(p.id, idx)}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="flex justify-center mt-3 gap-2">
                            {imagesArray.map((_, idx) => (
                              <span
                                key={idx}
                                className={`w-3 h-3 rounded-full cursor-pointer ${
                                  idx === slideIndex
                                    ? "bg-blue-400"
                                    : "bg-gray-600"
                                }`}
                                onClick={() =>
                                  setCurrentSlide((prev) => ({ ...prev, [p.id]: idx }))
                                }
                              ></span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Video */}
      {modalVideoID && (
        <div
          className="fixed inset-0 flex justify-center items-center z-50 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-[90%] md:w-[800px] aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${modalVideoID}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg shadow-lg"
            ></iframe>
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-white bg-red-600 rounded-full w-8 h-8 flex justify-center items-center font-bold hover:bg-red-700 transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}

{/* Lightbox Gambar */}
{lightbox.isOpen && (
  <div
    className="fixed inset-0 z-50 flex justify-center items-center bg-black/80 p-4"
    onClick={closeLightbox}
  >
    <div
      className="relative w-full h-full max-w-[90vw] max-h-[90vh] flex justify-center items-center"
      onClick={(e) => e.stopPropagation()}
    >
      <img
        src={`http://localhost:8080/uploads/${
          JSON.parse(
            projek.find((p) => p.id === lightbox.projekID)?.images || "[]"
          )[lightbox.imgIndex]
        }`}
        alt="Popup Gambar"
        className="max-w-full max-h-full object-contain rounded-lg"
      />

      {JSON.parse(
        projek.find((p) => p.id === lightbox.projekID)?.images || "[]"
      ).length > 1 && (
        <>
          <button
            onClick={() => navigateLightbox(-1)}
            className="absolute top-1/2 left-2 transform -translate-y-1/2 text-white text-3xl font-bold bg-black/50 rounded-full w-10 h-10 flex justify-center items-center hover:bg-black/70 transition"
          >
            ‹
          </button>
          <button
            onClick={() => navigateLightbox(1)}
            className="absolute top-1/2 right-2 transform -translate-y-1/2 text-white text-3xl font-bold bg-black/50 rounded-full w-10 h-10 flex justify-center items-center hover:bg-black/70 transition"
          >
            ›
          </button>
        </>
      )}

      <button
        onClick={closeLightbox}
        className="absolute top-2 right-2 text-white bg-red-600 rounded-full w-8 h-8 flex justify-center items-center font-bold hover:bg-red-700 transition"
      >
        ✕
      </button>
    </div>
  </div>
)}

      {/* Efek Neon */}
      <style jsx>{`
        .neon-border {
          position: relative;
          overflow: visible;
        }

        .neon-border::before,
        .neon-border::after {
          content: "";
          position: absolute;
          inset: -5px;
          border-radius: inherit;
          background: linear-gradient(
            120deg,
            #00ffff,
            #0066ff,
            #21e4a6ff
          );
          background-size: 400% 400%;
          animation: spinNeon 22s linear infinite;
          z-index: 0;
          filter: blur(15px);
          opacity: 0.15;
        }

        .neon-border::after {
          inset: -10px;
          filter: blur(15px);
          opacity: 0.5;
        }

        .neon-border > * {
          position: relative;
          z-index: 1;
        }

        @keyframes spinNeon {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </main>
  );
}
