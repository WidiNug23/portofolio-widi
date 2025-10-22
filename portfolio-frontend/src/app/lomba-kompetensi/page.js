'use client';
import { useEffect, useState } from "react";

export default function LombaPage() {
  const [lomba, setLomba] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [popupImage, setPopupImage] = useState(null);
  const [imageIndex, setImageIndex] = useState({}); // index slider per lomba

  const loadData = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/lomba");
      if (!res.ok) throw new Error("Gagal memuat data lomba");
      const data = await res.json();
      setLomba(data);
    } catch (err) {
      console.error("❌ Gagal fetch data:", err);
    }
  };

  useEffect(() => { loadData(); }, []);

  useEffect(() => {
    document.body.style.overflow = popupImage ? "hidden" : "auto";
  }, [popupImage]);

  const toggleExpand = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  const normalizeFileUrl = (filePath) => filePath ? `http://localhost:8080/${filePath.replace(/\\/g, "/").replace(/^\/+/, "")}` : null;

  // Auto slide per lomba
  useEffect(() => {
    const interval = setInterval(() => {
      setImageIndex(prev => {
        const newIndex = { ...prev };
        lomba.forEach(l => {
          const images = l.files?.filter(f => f.fileType === "image") || [];
          if (images.length > 1) {
            newIndex[l.id] = prev[l.id] === undefined ? 0 : (prev[l.id] + 1) % images.length;
          }
        });
        return newIndex;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [lomba]);

  return (
    <main className="p-8 bg-gray-950 min-h-screen text-gray-100 font-poppins">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center text-white" style={{ textShadow: '0 0 10px #a855f7, 0 0 20px #8b5cf6' }}>
        List Lomba
      </h1>

      {lomba.length === 0 ? (
        <p className="text-center text-gray-400">Memuat data lomba...</p>
      ) : (
        <div className="flex flex-col gap-10">
          {lomba.map(l => {
            const isExpanded = expanded[l.id];
            const textToShow = isExpanded ? l.deskripsi : (l.deskripsi?.length > 250 ? l.deskripsi.substring(0, 250) + "..." : l.deskripsi);
            const images = l.files?.filter(f => f.fileType === "image") || [];
            const pdfs = l.files?.filter(f => f.fileType === "pdf") || [];
            const currentIndex = imageIndex[l.id] || 0;

            return (
              <div key={l.id} className="relative group">
                <div className="neon-border rounded-2xl p-[2px]">
                  <div className="relative bg-gray-900 rounded-2xl p-6 flex flex-col md:flex-row gap-6 transition-transform duration-500 group-hover:scale-[1.02] group-hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]">

                    {/* KIRI: Detail */}
                    <div className="flex-1 min-w-0">
                      <h2 className="text-2xl font-bold text-white mb-3 break-words" style={{ textShadow: '0 0 2px #a855f7, 0 0 10px #8b5cf6' }}>
                        {l.nama}
                      </h2>
                      <p className="text-gray-300 mb-3 break-words leading-relaxed whitespace-pre-line">{textToShow}</p>
                      {l.deskripsi?.length > 250 && (
                        <button onClick={() => toggleExpand(l.id)} className="text-[#a855f7] hover:underline mb-4 font-semibold">
                          {isExpanded ? "Sembunyikan" : "Selengkapnya"}
                        </button>
                      )}
                      <p className="text-gray-400 mb-2"><strong>Tingkat:</strong> {l.tingkat || "-"}</p>
                      <p className="text-gray-400 mb-2"><strong>Tahun:</strong> {l.tahun || "-"}</p>
                      <p className="text-gray-400 mb-2"><strong>Hasil:</strong> {l.hasil || "-"}</p>
                      <p className="text-gray-400 mb-2"><strong>Penyelenggara:</strong> {l.penyelenggara || "-"}</p>

                      {pdfs.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {pdfs.map(f => {
                            const url = normalizeFileUrl(f.filePath);
                            return (
                              <a key={f.id} href={url} target="_blank" rel="noreferrer" className="inline-block bg-[#7c3aed] text-white font-semibold px-4 py-2 rounded-lg hover:bg-[#a855f7] transition">
                                📄 Lihat PDF
                              </a>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* KANAN: PDF + Image Slider */}
                    <div className="w-full md:w-[450px] flex flex-col gap-4">
                      {pdfs.length > 0 && (
                        <div className="w-full">
                          {pdfs.map(f => (
                            <object
                              key={f.id}
                              data={normalizeFileUrl(f.filePath)}
                              type="application/pdf"
                              width="100%"
                              height="200px"
                              className="rounded-xl border border-gray-700"
                            >
                              <p className="text-center text-gray-500 p-2">
                                Tidak dapat menampilkan PDF.{" "}
                                <a href={normalizeFileUrl(f.filePath)} target="_blank" rel="noreferrer" className="text-[#a855f7] underline">
                                  Klik di sini
                                </a>.
                              </p>
                            </object>
                          ))}
                        </div>
                      )}

                      {images.length > 0 && (
                        <>
                          <div className="w-full overflow-hidden border border-gray-700 rounded-xl bg-gray-950 relative h-64">
                            <div className="flex transition-transform duration-700" style={{ transform: `translateX(${-currentIndex * 100}%)` }}>
                              {images.map((img, idx) => (
                                <img
                                  key={idx}
                                  src={normalizeFileUrl(img.filePath)}
                                  alt={l.nama}
                                  className="w-full flex-shrink-0 h-64 object-cover cursor-pointer"
                                  onClick={() => setPopupImage({
                                    url: normalizeFileUrl(img.filePath),
                                    index: idx,
                                    lombaId: l.id,
                                    allImages: images
                                  })}
                                />
                              ))}
                            </div>
                          </div>

                          {images.length > 1 && (
                            <div className="flex gap-2 mt-2 justify-center">
                              {images.map((_, idx) => (
                                <span
                                  key={idx}
                                  onClick={() => setImageIndex(prev => ({ ...prev, [l.id]: idx }))}
                                  className={`w-3 h-3 rounded-full cursor-pointer transition-colors duration-300 ${idx === currentIndex ? "bg-[#a855f7]" : "bg-gray-500"}`}
                                />
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* POPUP LIGHTBOX */}
      {popupImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 backdrop-blur-sm"
          onClick={() => setPopupImage(null)}
        >
          <div className="relative max-h-[90vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            <img src={popupImage.url} alt="Preview" className="rounded shadow-lg max-h-[90vh] max-w-[90vw]" />

            {popupImage.allImages.length > 1 && (
              <>
                <button
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded hover:bg-opacity-75"
                  onClick={() => {
                    const prev = (popupImage.index - 1 + popupImage.allImages.length) % popupImage.allImages.length;
                    setPopupImage(prevImg => ({ ...prevImg, url: normalizeFileUrl(popupImage.allImages[prev].filePath), index: prev }));
                  }}
                >❮</button>
                <button
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded hover:bg-opacity-75"
                  onClick={() => {
                    const next = (popupImage.index + 1) % popupImage.allImages.length;
                    setPopupImage(nextImg => ({ ...nextImg, url: normalizeFileUrl(popupImage.allImages[next].filePath), index: next }));
                  }}
                >❯</button>
              </>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .neon-border { position: relative; overflow: visible; }
        .neon-border::before,
        .neon-border::after {
          content: "";
          position: absolute;
          inset: -5px;
          border-radius: inherit;
          background: linear-gradient(120deg,#a855f7,#8b5cf6,#9333ea,#7c3aed);
          background-size: 400% 400%;
          animation: spinNeon 18s linear infinite;
          z-index: 0;
          filter: blur(15px);
          opacity: 0.25;
        }
        .neon-border::after { inset: -10px; filter: blur(25px); opacity: 0.5; }
        .neon-border > * { position: relative; z-index: 1; }
        @keyframes spinNeon {0% { background-position:0% 50%; } 50% { background-position:100% 50%; } 100% { background-position:0% 50%; }}
      `}</style>
    </main>
  );
}
