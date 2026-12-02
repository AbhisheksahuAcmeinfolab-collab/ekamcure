"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Banner image
import img from "../../assets/recent/Gallery 1.webp";

// ===== 1. FIJI FOLDER IMPORTS (../../assets/gallery/fiji/...) =====
import fijiAmitKumar from "../../assets/gallery/fiji/Mr. Amit Kumar.png";
import fijiBimlaWati from "../../assets/gallery/fiji/Mrs. Bimla Wati.png";
import fijiPatient from "../../assets/gallery/fiji/Mr. Patient Fiji.png";
import fijiKamalPrakash from "../../assets/gallery/fiji/Mr. kamal Prakash Nadi.png";
import fijiKeshwanPrasad from "../../assets/gallery/fiji/Mr. Keshwan Prasad.png";
import fijiSanjeetKumar from "../../assets/gallery/fiji/Mr. Sanjeet Kumar.png";
import fijiSureshChand from "../../assets/gallery/fiji/Mr. Suresh Chand.png";
import fijiNarendraChandra from "../../assets/gallery/fiji/Mr. Narendra Chandra.png";
import fijiNitinPratap from "../../assets/gallery/fiji/Mr. Nitin Nilash Pratap.png";
import fijiSatishChandra from "../../assets/gallery/fiji/Mr. Satish Chandra.png";

// ===== 2. MAURITIUS FOLDER IMPORTS (../../assets/gallery/mauritius/...) =====
import mauAziimRamzan from "../../assets/gallery/mauritius/Mr. Aziim Ramzan.png";
import mauPatient2 from "../../assets/gallery/mauritius/Mr. Mauritius (2).png";
import mauPatient1 from "../../assets/gallery/mauritius/Mr. Mauritius.png";
import mauPravinBagumbur from "../../assets/gallery/mauritius/Mr. PRAVIN BAGUMBUR.png";
import mauRobinBobulal from "../../assets/gallery/mauritius/Mr. Robin Bobulal.png";
import mauSunilduthPutty from "../../assets/gallery/mauritius/Mr. Sunilduth Putty.png";
import mauSunilduttPutty from "../../assets/gallery/mauritius/Mr. Sunildutt Putty.png";
import mauVedanandPrayag from "../../assets/gallery/mauritius/Mr. Vedanand Prayag.png";
import mauSoonitaGoorbin from "../../assets/gallery/mauritius/Ms. Soonita Goorbin.png";

// ===== 3. ZIMBABWE FOLDER IMPORTS (../../assets/gallery/zimbabwe/...) =====
import zimFlorence from "../../assets/gallery/zimbabwe/Florence.png";
import zimMasterKyire from "../../assets/gallery/zimbabwe/Master Kyire.png";
import zimChristopherMuza from "../../assets/gallery/zimbabwe/Mr. Christopher Muza.png";
import zimDennisGoredema from "../../assets/gallery/zimbabwe/Mr. Dennis Goredema.png";
import zimKamurayiMambayo from "../../assets/gallery/zimbabwe/Mr. Kamurayi Mambayo.png";
import zimPatient2 from "../../assets/gallery/zimbabwe/Mr. Patient (2).png";
import zimPatient1 from "../../assets/gallery/zimbabwe/Mr. Patient.png";
import zimBhunuLetitia from "../../assets/gallery/zimbabwe/Mrs. Bhunu Letitia Tambudzai.png";
import zimEugenia from "../../assets/gallery/zimbabwe/Mrs. Eugenia.png";
// Note: Agar zimbabwe folder mein file ka naam alag hai (jaise Mrs. Shylotte.png), toh exact naam likh kar uncomment kar dein:
// import zimShylotte from "../../assets/gallery/zimbabwe/Mrs. Shylotte's.png";
import zimPatientCard2 from "../../assets/gallery/zimbabwe/Zimbabwe Patient (2).png";
import zimPatientCard1 from "../../assets/gallery/zimbabwe/Zimbabwe Patient.png";

// ===== 4. OTHER INTERNATIONAL FOLDER IMPORTS (../../assets/gallery/otherinternationalpatient/...) =====
// Jab otherinternationalpatient folder mein .png files upload karein, tab yahan import add karein:
// import otherSample from "../../assets/gallery/otherinternationalpatient/Sample Name.png";

const GALLERY_DATA = {
  fiji: [
    { src: fijiAmitKumar, title: "Mr. Amit Kumar", country: "Fiji" },
    { src: fijiBimlaWati, title: "Mrs. Bimla Wati", country: "Fiji" },
    { src: fijiPatient, title: "Mr. Patient Fiji", country: "Fiji" },
    { src: fijiKamalPrakash, title: "Mr. Kamal Prakash Nadi", country: "Fiji" },
    { src: fijiKeshwanPrasad, title: "Mr. Keshwan Prasad", country: "Fiji" },
    { src: fijiSanjeetKumar, title: "Mr. Sanjeet Kumar", country: "Fiji" },
    { src: fijiSureshChand, title: "Mr. Suresh Chand", country: "Fiji" },
    { src: fijiNarendraChandra, title: "Mr. Narendra Chandra", country: "Fiji" },
    { src: fijiNitinPratap, title: "Mr. Nitin Nilash Pratap", country: "Fiji" },
    { src: fijiSatishChandra, title: "Mr. Satish Chandra", country: "Fiji" },
  ],
  mauritius: [
    { src: mauAziimRamzan, title: "Mr. Aziim Ramzan", country: "Mauritius" },
    { src: mauPatient2, title: "Mauritius Patient", country: "Mauritius" },
    { src: mauPatient1, title: "Mauritius Patient", country: "Mauritius" },
    { src: mauPravinBagumbur, title: "Mr. Pravin Bagumbur", country: "Mauritius" },
    { src: mauRobinBobulal, title: "Mr. Robin Bobulal", country: "Mauritius" },
    { src: mauSunilduthPutty, title: "Mr. Sunilduth Putty", country: "Mauritius" },
    { src: mauSunilduttPutty, title: "Mr. Sunildutt Putty", country: "Mauritius" },
    { src: mauVedanandPrayag, title: "Mr. Vedanand Prayag", country: "Mauritius" },
    { src: mauSoonitaGoorbin, title: "Ms. Soonita Goorbin", country: "Mauritius" },
  ],
  zimbabwe: [
    { src: zimFlorence, title: "Florence", country: "Zimbabwe" },
    { src: zimMasterKyire, title: "Master Kyire", country: "Zimbabwe" },
    { src: zimChristopherMuza, title: "Mr. Christopher Muza", country: "Zimbabwe" },
    { src: zimDennisGoredema, title: "Mr. Dennis Goredema", country: "Zimbabwe" },
    { src: zimKamurayiMambayo, title: "Mr. Kamurayi Mambayo", country: "Zimbabwe" },
    { src: zimPatient2, title: "Zimbabwe Patient", country: "Zimbabwe" },
    { src: zimPatient1, title: "Zimbabwe Patient", country: "Zimbabwe" },
    { src: zimBhunuLetitia, title: "Mrs. Bhunu Letitia Tambudzai", country: "Zimbabwe" },
    { src: zimEugenia, title: "Mrs. Eugenia", country: "Zimbabwe" },
    // { src: zimShylotte, title: "Mrs. Shylotte", country: "Zimbabwe" },
    { src: zimPatientCard2, title: "Zimbabwe Patient", country: "Zimbabwe" },
    { src: zimPatientCard1, title: "Zimbabwe Patient", country: "Zimbabwe" },
  ],
  other: [],
};

const FILTER_TABS = [
  { key: "all", label: "All Patients" },
  { key: "fiji", label: "Fiji" },
  { key: "mauritius", label: "Mauritius" },
  { key: "zimbabwe", label: "Zimbabwe" },
  { key: "other", label: "Other International" },
];

export default function PhotoGallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleImages = useMemo(() => {
    if (activeFilter === "all") {
      return [
        ...GALLERY_DATA.fiji,
        ...GALLERY_DATA.mauritius,
        ...GALLERY_DATA.zimbabwe,
        ...GALLERY_DATA.other,
      ];
    }
    return GALLERY_DATA[activeFilter] || [];
  }, [activeFilter]);

  const counts = useMemo(
    () => ({
      all:
        GALLERY_DATA.fiji.length +
        GALLERY_DATA.mauritius.length +
        GALLERY_DATA.zimbabwe.length +
        GALLERY_DATA.other.length,
      fiji: GALLERY_DATA.fiji.length,
      mauritius: GALLERY_DATA.mauritius.length,
      zimbabwe: GALLERY_DATA.zimbabwe.length,
      other: GALLERY_DATA.other.length,
    }),
    []
  );

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setSelectedIndex(null);
  };

  const handlePrev = useCallback(() => {
    if (selectedIndex === null || visibleImages.length === 0) return;
    setSelectedIndex((prev) =>
      prev === 0 ? visibleImages.length - 1 : prev - 1
    );
  }, [selectedIndex, visibleImages.length]);

  const handleNext = useCallback(() => {
    if (selectedIndex === null || visibleImages.length === 0) return;
    setSelectedIndex((prev) =>
      prev === visibleImages.length - 1 ? 0 : prev + 1
    );
  }, [selectedIndex, visibleImages.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") setSelectedIndex(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  const activeTabLabel =
    FILTER_TABS.find((tab) => tab.key === activeFilter)?.label || "All Patients";

  return (
    <main className="bg-[#F6F9FD] min-h-screen">
      {/* ===== HERO BANNER SECTION ===== */}
      <div className="relative w-full h-[240px] md:h-[320px] bg-gradient-to-r from-[#053161] via-[#1B4F9C] to-[#053161] flex items-center justify-center overflow-hidden">
        <Image
          src={img}
          alt="Photo Gallery Banner"
          fill
          priority
          className="object-cover opacity-25 mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wider uppercase mb-3">
            Ekam Photo Gallery
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Gallery
          </h1>
          <p className="text-white/80 text-sm md:text-base mt-3 leading-relaxed font-light">
            Glimpses of recovery moments, doctor consultations, and medical support experiences of our global patients in India.
          </p>
        </div>
      </div>

      {/* ===== FILTER TABS & PHOTO GRID SECTION ===== */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Country Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3 mb-10">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleFilterChange(tab.key)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                    isActive
                      ? "bg-[#053161] text-white border-[#053161] shadow-md scale-[1.02]"
                      : "bg-white text-[#053161] border-[#DCE5F0] hover:border-[#1B4F9C] hover:bg-blue-50/50"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#EEF3FA] text-[#1B4F9C]"
                    }`}
                  >
                    {counts[tab.key]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Section Heading */}
          <div className="flex flex-col items-center mb-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#053161]">
              {activeTabLabel}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Showing {visibleImages.length}{" "}
              {visibleImages.length === 1 ? "patient" : "patients"} with doctors and hospital coordinators
            </p>
          </div>

          {/* Cards Grid or Empty State */}
          {visibleImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {visibleImages.map((item, i) => (
                <motion.div
                  key={`${activeFilter}-${item.title}-${i}`}
                  onClick={() => setSelectedIndex(i)}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#E1E8F0] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(i * 0.02, 0.3) }}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#053161]/85 backdrop-blur-xs text-white text-[11px] font-medium tracking-wide">
                      {item.country}
                    </span>
                  </div>
                  <div className="p-4 bg-white border-t border-gray-100">
                    <p className="text-[#053161] font-semibold text-sm line-clamp-1 text-center">
                      {item.title}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E1E8F0] p-12 text-center max-w-xl mx-auto shadow-xs">
              <p className="text-[#053161] font-bold text-lg">
                Photos Coming Soon
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Patient photos for this category will be updated here shortly.
              </p>
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#053161] text-white text-sm font-semibold hover:bg-[#1B4F9C] transition-colors cursor-pointer"
              >
                View All Patients
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===== LIGHTBOX / POPUP MODAL ===== */}
      <AnimatePresence>
        {selectedIndex !== null && visibleImages[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-5 right-5 z-50 p-2.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 p-3 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 border border-white/10 rounded-full transition-all cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 p-3 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 border border-white/10 rounded-full transition-all cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Image Container */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center"
            >
              <motion.div
                key={`${activeFilter}-${selectedIndex}`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-[70vh] md:h-[80vh]"
              >
                <Image
                  src={visibleImages[selectedIndex].src}
                  alt={visibleImages[selectedIndex].title}
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>

              {/* Title & Counter */}
              <div className="mt-4 text-center">
                <p className="text-white text-base md:text-lg font-medium">
                  {visibleImages[selectedIndex].title} ({visibleImages[selectedIndex].country})
                </p>
                <p className="text-white/60 text-xs mt-1">
                  {selectedIndex + 1} / {visibleImages.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
