"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  ArrowUpRight,
  MapPin,
  Building2,
  Stethoscope,
  Globe,
} from "lucide-react";

// Banner image
import img from "../../assets/recent/Gallery 1.webp";

const DEFAULT_VIDEO_GALLERY_URL = "/video";

// ===== 1. FIJI FOLDER IMPORTS (../../assets/gallery/fiji/...) =====
import fijiNitinPratap from "../../assets/gallery/fiji/Mr. Nitin Nilash Pratap.png";
import fijiSanjeetKumar from "../../assets/gallery/fiji/Mr. Sanjeet Kumar.png";
import fijiBimlaWati from "../../assets/gallery/fiji/Mrs. Bimla Wati.png";
import fijiAmitKumar from "../../assets/gallery/fiji/Mr. Amit Kumar.png";
import fijiKeshwanPrasad from "../../assets/gallery/fiji/Mr. Keshwan Prasad.png";
import fijiKamalPrakash from "../../assets/gallery/fiji/Mr. kamal Prakash Nadi.png";
import fijiNarendraChandra from "../../assets/gallery/fiji/Mr. Narendra Chandra.png";
import fijiPatient from "../../assets/gallery/fiji/Mr. Patient Fiji.png";
import fijiSatishChandra from "../../assets/gallery/fiji/Mr. Satish Chandra.png";
import fijiSureshChand from "../../assets/gallery/fiji/Mr. Suresh Chand.png";

// ===== 2. MAURITIUS FOLDER IMPORTS (../../assets/gallery/mauritius/...) =====
import mauAnandKumarChinia from "../../assets/gallery/mauritius/Mr. Anand Kumar Chinia.png";
import mauPravinBagumbur from "../../assets/gallery/mauritius/Mr. PRAVIN BAGUMBUR.png";
import mauMarieLine from "../../assets/gallery/mauritius/Marie Line.png";
import mauRobinBobulal from "../../assets/gallery/mauritius/Mr. Robin Bobulal.png";
import mauSoonitaGoorbin from "../../assets/gallery/mauritius/Ms. Soonita Goorbin.png";
import mauPatient2 from "../../assets/gallery/mauritius/Mr. Mauritius (2).png";
import mauPatient1 from "../../assets/gallery/mauritius/Mr. Mauritius.png";
import mauAziimRamzan from "../../assets/gallery/mauritius/Mr. Aziim Ramzan.png";
import mauVedanandPrayag from "../../assets/gallery/mauritius/Mr. Vedanand Prayag.png";
import mauSunilduthPutty from "../../assets/gallery/mauritius/Mr. Sunilduth Putty.png";

// ===== 3. ZIMBABWE FOLDER IMPORTS (../../assets/gallery/zimbabwe/...) =====
import zimMasterKyire from "../../assets/gallery/zimbabwe/Master Kyire.png";
import zimPatientCard2 from "../../assets/gallery/zimbabwe/Zimbabwe Patient (2).png";
import zimPatientCard1 from "../../assets/gallery/zimbabwe/Zimbabwe Patient.png";
import zimEmanuelNyanyiwa from "../../assets/gallery/zimbabwe/Mr. Emanuel Nyanyiwa.png";
import zimEstherMazando from "../../assets/gallery/zimbabwe/Mr. Esther Mazando.png";
import zimShingiChinove from "../../assets/gallery/zimbabwe/Mr. Shingi Chinove.png";
import zimKamurayiMambayo from "../../assets/gallery/zimbabwe/Mr. Kamurayi Mambayo.png";
import zimFlorence from "../../assets/gallery/zimbabwe/Florence.png";
import zimPatient1 from "../../assets/gallery/zimbabwe/Mr. Patient.png";
import zimPatient2 from "../../assets/gallery/zimbabwe/Mr. Patient (2).png";
import zimEugenia from "../../assets/gallery/zimbabwe/Mrs. Eugenia.png";
import zimBhunuLetitia from "../../assets/gallery/zimbabwe/Mrs. Bhunu Letitia Tambudzai.png";
import zimDennisGoredema from "../../assets/gallery/zimbabwe/Mr. Dennis Goredema.png";
import zimChristopherMuza from "../../assets/gallery/zimbabwe/Mr. Christopher Muza.png";

// ===== 4. OTHER INTERNATIONAL FOLDER IMPORTS (../../assets/gallery/otherinternationalpatient/...) =====
import otherSample from "../../assets/gallery/otherinternationalpatient/Bangladesh Patient.png";

const GALLERY_DATA = {
  fiji: [
    { src: fijiNitinPratap, title: "Mr. Nitin Nilesh Pratap", country: "Fiji", treatment: "Underwent Valve Replacement Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India" , videoUrl: "https://youtu.be/9B8U6ksHqIg?si=-V3OVT9NVlOJeTll" },
    { src: fijiSanjeetKumar, title: "Mr. Sanjeet Kumar", country: "Fiji", treatment: "Orthopedic", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India" , videoUrl: "https://youtu.be/QAdC7-ZK8js?si=FLP9utwK_ebFzAEO" },
    { src: fijiBimlaWati, title: "Mrs. Bimla Wati", country: "Fiji", treatment: "Spine Surgery", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India" , videoUrl: "https://youtu.be/tpSRme1ZaZU?si=zqs96AZd65dr85uy" },
    { src: fijiAmitKumar, title: "Mr. Amit Kumar", country: "Fiji", treatment: "Stem Cell Threapy", hospital: "The Sight Avenue Eye Hospital", location: "India" , videoUrl: "https://youtube.com/shorts/WEt7FHNQkes?si=TngY_ts-7VU53-3D" },
    { src: fijiKeshwanPrasad, title: "Mr. Keshwan Prasad", country: "Fiji", treatment: "Underwent Coronary Artery Bypass Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "Noida Sec-128, India", videoUrl: "https://www.youtube.com/watch?v=kFUijCYIHAU" },
    { src: fijiKamalPrakash, title: "Mr. Kamal Prakash Nadi", country: "Fiji", treatment: "Tumour in my Jaw", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", videoUrl: "https://www.youtube.com/watch?v=AjRSPGuUq50" },
    { src: fijiNarendraChandra, title: "Mr. Narendra Chandra", country: "Fiji", treatment: "Glaucoma", hospital: "The Sight Avenue , Eye Hospital", location: "Delhi, India" , videoUrl: "https://youtube.com/shorts/Pff8E-B-0II?si=HwfCvZksAQawA0jo" },
    { src: fijiPatient, title: "Mr. Devandra Kumar", country: "Fiji", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#" },
    { src: fijiSatishChandra, title: "Mr. Satish Chandra", country: "Fiji", treatment: "Eye", hospital: "The Sight Avenue", location: "Delhi, India" , videoUrl: "#" },
    { src: fijiSureshChand, title: "Mr. Suresh Chand", country: "Fiji", treatment: "Heart surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "New Delhi, India", videoUrl: "https://www.youtube.com/watch?v=jMaLr0QkPZk" },
  ],
  mauritius: [
    { src: mauAnandKumarChinia, title: "Mr. Anand Kumar Chinia", country: "Mauritius", treatment: "Minimally Invasive Bypass Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India" , videoUrl: "#" },
    { src: mauPravinBagumbur, title: "Mr. Pravin Bagumbur", country: "Mauritius", treatment: "Minimal Invasive Cardiac Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India", videoUrl: "https://www.youtube.com/watch?v=YVseF9wkpao" },
    { src: mauPravinBagumbur, title: "Mrs. Marie Line", country: "Mauritius", treatment: "Knee Replacement", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India", videoUrl: "https://youtu.be/22At_3bi8q8?si=PeAnw661WIVYfn4t" },
    { src: mauRobinBobulal, title: "Mr. Robin Bobulal", country: "Mauritius", treatment: "Cornea Transplant", hospital: "The Sight Avenue , Eye Hospital", location: "India" , videoUrl: "https://youtu.be/9WgEyTjjj3Q?si=o2hDqfwK00hjJIV6" },
    { src: mauSoonitaGoorbin, title: "Ms. Soonita Goorbin", country: "Mauritius", treatment: "Heart Treatment", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India" , videoUrl: "https://youtu.be/YCJe0xCKQ5E?si=K9xiYf7x1hGaMeVS" },
    { src: mauPatient2, title: "Mr. Dwijesh Singh", country: "Mauritius", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#"},
    { src: mauPatient1, title: "Aarvish", country: "Mauritius", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#" },
    { src: mauAziimRamzan, title: "Mr. Aziim Ramzan", country: "Mauritius", treatment: "Elbow Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "Noida, India", videoUrl: "https://youtu.be/u--DGk3BKYk?si=EbWvV1CoN0WYzDRR" },
    { src: mauVedanandPrayag, title: "Mr. Vedanand Prayag", country: "Mauritius", treatment: "Block Arteries", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India" , videoUrl: "#" },
    { src: mauSunilduthPutty, title: "Mr. Sunilduth Putty", country: "Mauritius", treatment: "Minimally Invasive Bypass Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "Noida, India", videoUrl: "https://www.youtube.com/watch?v=-byO8roa5vI" },
  ],
  zimbabwe: [
    { src: zimMasterKyire, title: "Master Kyrie", country: "Zimbabwe", treatment: "Nephrectomy", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India" , videoUrl: "https://youtu.be/cmpmzEO_KxY?si=e9T89LWys1Glhy3W"},
    { src: zimPatient2, title: "Mr. Emanuel Nyanyiwa", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#" },
    { src: zimPatient1, title: "Mr. Oscar Furusa", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#"},
    { src: zimEmanuelNyanyiwa, title: "Mr. Emanuel Nyanyiwa", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#"},
    { src: zimEstherMazando, title: "Mr. Esther Mazando", country: "Zimbabwe", treatment: "Gallbladder Stone Surgery", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India" , videoUrl: "#" },
    { src: zimShingiChinove, title: "Mr. Shingi Chinove", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#" },
    { src: zimKamurayiMambayo, title: "Mr. Kamurayi Mambayo", country: "Zimbabwe", treatment: "Hip Replacement Surgery", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "Noida, India", videoUrl: "https://www.youtube.com/watch?v=FuX4pQNBNEY" },
    { src: zimFlorence, title: "Florence", country: "Zimbabwe", treatment: "Calcaneal Spur", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", videoUrl: "https://www.youtube.com/watch?v=2UnjdXoTSNo" },
    { src: zimPatientCard1, title: "Charles Shava and Liberty Mhlanga", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#" },
    { src: zimEugenia, title: "Mrs. Eugenia", country: "Zimbabwe", treatment: "Total Knee Replacement Surgery", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India" , videoUrl: "#" },
    { src: zimBhunuLetitia, title: "Mrs. Bhunu Letitia Tambudzai", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#" },
    { src: zimDennisGoredema, title: "Mr. Dennis Goredema", country: "Zimbabwe", treatment: "Eye Treatment", hospital: "The Sight Avenue Eye Hospital", location: "India", videoUrl: "https://www.youtube.com/watch?v=12FGoVnCtzs" },
    { src: zimPatientCard2, title: "Mrs. Emma Sibanda", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India" , videoUrl: "#" },
    { src: zimChristopherMuza, title: "Mr. Christopher Muza", country: "Zimbabwe", treatment: "Urology", hospital: "Yatharth Hospital", location: "Noida, India" , videoUrl: "https://youtube.com/shorts/ihSPxijUZzc?si=VRbcHQrfhi80ksHC" },
  ],
  other: [
    { src: otherSample, title: "Abdullah AI Mamun", country: "Bangladesh", treatment: "Health Checkup", hospital: "Balaji Action Hospital", location: "Paschim Vihar, New Delhi, India" , videoUrl: "https://youtube.com/shorts/m4Ocj1jPiCc?si=jZ-9RkpmNYYnW09j" },
  ],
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
      <div className="relative w-full h-[220px] md:h-[290px] bg-gradient-to-r from-[#053161] via-[#1B4F9C] to-[#053161] flex items-center justify-center overflow-hidden">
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
          <p className="text-white/85 text-sm md:text-base mt-2.5 leading-relaxed font-light">
            Glimpses of recovery moments, doctor consultations, and medical support experiences of our global patients in India.
          </p>
        </div>
      </div>

      {/* ===== FILTER TABS & 3-COLUMN DETAILED GRID ===== */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Country Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleFilterChange(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#053161] text-white border-[#053161] shadow-md scale-[1.02]"
                      : "bg-white text-[#053161] border-[#DCE5F0] hover:border-[#1B4F9C] hover:bg-blue-50/60"
                  }`}
                >
                  {tab.label}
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

          {/* 3-Column Detailed Cards Grid */}
          {visibleImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleImages.map((item, i) => (
                <motion.article
                  key={`${activeFilter}-${item.title}-${i}`}
                  className="group relative bg-white rounded-2xl overflow-hidden border border-[#DCE5F0] shadow-sm hover:shadow-2xl hover:shadow-blue-950/10 hover:-translate-y-1.5 hover:border-[#1B4F9C]/60 transition-all duration-300 flex flex-col"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: Math.min(i * 0.02, 0.25) }}
                >
                  {/* Clickable Horizontal Photo */}
                  <div
                    onClick={() => setSelectedIndex(i)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 cursor-pointer"
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#053161]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  </div>

                  {/* Detailed Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#1B4F9C] bg-[#EEF4FC] px-2.5 py-0.5 rounded-full">
                          {item.country}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-700">
                          Verified
                        </span>
                      </div>

                      <h3
                        onClick={() => setSelectedIndex(i)}
                        className="text-base font-bold text-[#053161] leading-snug mb-3 line-clamp-1 group-hover:text-[#1B4F9C] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </h3>

                      <div className="space-y-1.5 text-xs text-slate-600">
                        <p className="flex items-center gap-2 line-clamp-1">
                          <Globe className="w-3.5 h-3.5 text-[#1B4F9C] shrink-0" />
                          <span>
                            <strong className="text-slate-800">Country:</strong>{" "}
                            {item.country}
                          </span>
                        </p>
                        <p className="flex items-center gap-2 line-clamp-1">
                          <Stethoscope className="w-3.5 h-3.5 text-[#1B4F9C] shrink-0" />
                          <span>
                            <strong className="text-slate-800">Treatment:</strong>{" "}
                            {item.treatment}
                          </span>
                        </p>
                        <p className="flex items-center gap-2 line-clamp-1">
                          <Building2 className="w-3.5 h-3.5 text-[#1B4F9C] shrink-0" />
                          <span>
                            <strong className="text-slate-800">Hospital:</strong>{" "}
                            {item.hospital}
                          </span>
                        </p>
                        <p className="flex items-center gap-2 line-clamp-1">
                          <MapPin className="w-3.5 h-3.5 text-[#1B4F9C] shrink-0" />
                          <span>
                            <strong className="text-slate-800">Location:</strong>{" "}
                            {item.location}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Watch Video Button */}
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      {item.videoUrl ? (
                        <a
                          href={item.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[#053161] group-hover:bg-[#1B4F9C] text-white text-xs font-semibold transition-all duration-300 shadow-xs"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Watch Video</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : (
                        <Link
                          href={DEFAULT_VIDEO_GALLERY_URL}
                          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[#EEF4FC] hover:bg-[#053161] text-[#053161] hover:text-white text-xs font-semibold transition-all duration-300"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Watch Video</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#DCE5F0] p-12 text-center max-w-xl mx-auto shadow-xs">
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
                className="relative w-full h-[65vh] md:h-[75vh]"
              >
                <Image
                  src={visibleImages[selectedIndex].src}
                  alt={visibleImages[selectedIndex].title}
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>

              {/* Title, Details & Counter */}
              <div className="mt-4 text-center">
                <p className="text-white text-base md:text-lg font-medium">
                  {visibleImages[selectedIndex].title} ({visibleImages[selectedIndex].country})
                </p>
                <p className="text-white/75 text-xs md:text-sm mt-1">
                  {visibleImages[selectedIndex].treatment} • {visibleImages[selectedIndex].hospital}, {visibleImages[selectedIndex].location}
                </p>
                <p className="text-white/50 text-xs mt-1">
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
