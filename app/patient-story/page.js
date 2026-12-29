"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, ArrowUpRight, MapPin, Building2, Stethoscope, Globe } from "lucide-react";

// Banner image
import img from "../../assets/recent/Testimonial.webp";

const DEFAULT_VIDEO_GALLERY_URL = "/video";

// ===== 1. FIJI (10) =====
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

// ===== 2. MAURITIUS (9) =====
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

// ===== 3. ZIMBABWE (14) =====
import zimMasterKyire from "../../assets/gallery/zimbabwe/Master Kyire.png";
import zimPatient2 from "../../assets/gallery/zimbabwe/Mr. Patient (2).png";
import zimPatient1 from "../../assets/gallery/zimbabwe/Mr. Patient.png";
import zimEmanuelNyanyiwa from "../../assets/gallery/zimbabwe/Mr. Emanuel Nyanyiwa.png";
import zimEstherMazando from "../../assets/gallery/zimbabwe/Mr. Esther Mazando.png";
import zimShingiChinove from "../../assets/gallery/zimbabwe/Mr. Shingi Chinove.png";
import zimKamurayiMambayo from "../../assets/gallery/zimbabwe/Mr. Kamurayi Mambayo.png";
import zimFlorence from "../../assets/gallery/zimbabwe/Florence.png";
import zimPatientCard1 from "../../assets/gallery/zimbabwe/Zimbabwe Patient.png";
import zimEugenia from "../../assets/gallery/zimbabwe/Mrs. Eugenia.png";
import zimBhunuLetitia from "../../assets/gallery/zimbabwe/Mrs. Bhunu Letitia Tambudzai.png";
import zimDennisGoredema from "../../assets/gallery/zimbabwe/Mr. Dennis Goredema.png";
import zimPatientCard2 from "../../assets/gallery/zimbabwe/Zimbabwe Patient (2).png";
import zimChristopherMuza from "../../assets/gallery/zimbabwe/Mr. Christopher Muza.png";

// ===== 4. OTHER INTERNATIONAL (1) =====
import otherBangladeshPatient from "../../assets/gallery/otherinternationalpatient/Bangladesh Patient.png";

const PATIENTS = [
  // Fiji
  { name: "Mr. Nitin Nilesh Pratap", country: "Fiji", treatment: "Underwent Valve Replacement Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India", media: fijiNitinPratap , videoUrl: "https://youtu.be/9B8U6ksHqIg?si=-V3OVT9NVlOJeTll" },
  { name: "Mr. Sanjeet Kumar", country: "Fiji", treatment: "Orthopedic", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", media: fijiSanjeetKumar , videoUrl: "https://youtu.be/QAdC7-ZK8js?si=FLP9utwK_ebFzAEO" },
  { name: "Mrs. Bimla Wati", country: "Fiji", treatment: "Spine Surgery", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", media: fijiBimlaWati , videoUrl: "https://youtu.be/tpSRme1ZaZU?si=zqs96AZd65dr85uy" },
  { name: "Mr. Amit Kumar", country: "Fiji", treatment: "Stem Cell Threapy", hospital: "The Sight Avenue Eye Hospital", location: "India", media: fijiAmitKumar , videoUrl: "https://youtube.com/shorts/WEt7FHNQkes?si=TngY_ts-7VU53-3D" },
  { name: "Mr. Keshwan Prasad", country: "Fiji", treatment: "Underwent Coronary Artery Bypass Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "Noida Sec-128, India", media: fijiKeshwanPrasad, videoUrl: "https://www.youtube.com/watch?v=kFUijCYIHAU" },
  { name: "Mr. Kamal Prakash Nadi", country: "Fiji", treatment: "Tumour in my Jaw", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", media: fijiKamalPrakash, videoUrl: "https://www.youtube.com/watch?v=AjRSPGuUq50" },
  { name: "Mr. Narendra Chandra", country: "Fiji", treatment: "Glaucoma", hospital: "The Sight Avenue , Eye Hospital", location: "Delhi, India", media: fijiNarendraChandra , videoUrl: "https://youtube.com/shorts/Pff8E-B-0II?si=HwfCvZksAQawA0jo" },
  { name: "Mr. Devandra Kumar", country: "Fiji", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: fijiPatient , videoUrl: "#" },
  { name: "Mr. Satish Chandra", country: "Fiji", treatment: "Eye", hospital: "The Sight Avenue", location: "Delhi, India", media: fijiSatishChandra , videoUrl: "#" },
  { name: "Mr. Suresh Chand", country: "Fiji", treatment: "Heart surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "New Delhi, India", media: fijiSureshChand, videoUrl: "https://www.youtube.com/watch?v=jMaLr0QkPZk" },

  // Mauritius
  { name: "Mr. Anand Kumar Chinia", country: "Mauritius", treatment: "Minimally Invasive Bypass Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India", media: mauAnandKumarChinia , videoUrl: "#" },
  { name: "Mr. Pravin Bagumbur", country: "Mauritius", treatment: "Minimal Invasive Cardiac Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India", media: mauPravinBagumbur, videoUrl: "https://www.youtube.com/watch?v=YVseF9wkpao" },
  { name: "Mrs. Marie Line", country: "Mauritius", treatment: "Knee Replacement", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India", media: mauMarieLine, videoUrl: "https://youtu.be/22At_3bi8q8?si=PeAnw661WIVYfn4t" },
  { name: "Mr. Robin Bobulal", country: "Mauritius", treatment: "Cornea Transplant", hospital: "The Sight Avenue , Eye Hospital", location: "India", media: mauRobinBobulal , videoUrl: "https://youtu.be/9WgEyTjjj3Q?si=9fAQslglr-vXdHnG" },
  { name: "Ms. Soonita Goorbin", country: "Mauritius", treatment: "Heart Treatment", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India", media: mauSoonitaGoorbin , videoUrl: "https://youtu.be/YCJe0xCKQ5E?si=K9xiYf7x1hGaMeVS" },
  { name: "Mr Dwijesh Singh", country: "Mauritius", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: mauPatient2 , videoUrl: "#" },
  { name: "Aarvish", country: "Mauritius", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: mauPatient1 , videoUrl: "#" },
  { name: "Mr. Aziim Ramzan", country: "Mauritius", treatment: "Elbow Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "Noida, India", media: mauAziimRamzan, videoUrl: "https://youtu.be/u--DGk3BKYk?si=EbWvV1CoN0WYzDRR" },
  { name: "Mr. Vedanand Prayag", country: "Mauritius", treatment: "Block Arteries", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "India", media: mauVedanandPrayag , videoUrl: "#" },
  { name: "Mr. Sunilduth Putty", country: "Mauritius", treatment: "Minimally Invasive Bypass Surgery", hospital: "Max Super Speciality Hospital, Sector 128, Noida", location: "Noida, India", media: mauSunilduthPutty, videoUrl: "https://www.youtube.com/watch?v=-byO8roa5vI" },

  // Zimbabwe
  { name: "Master Kyire", country: "Zimbabwe", treatment: "Nephrectomy", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", media: zimMasterKyire , videoUrl: "https://youtu.be/cmpmzEO_KxY?si=e9T89LWys1Glhy3W" },
  { name: "Mr. Emanuel Nyanyiwa", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: zimPatient2 , videoUrl: "#" },
  { name: "Mr. Oscar Furusa", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: zimPatient1 , videoUrl: "#" },
  { name: "Mr. Emanuel Nyanyiwa", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: zimEmanuelNyanyiwa , videoUrl: "#" },
  { name: "Mr. Esther Mazando", country: "Zimbabwe", treatment: "Gallbladder Stone Surgery", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", media: zimEstherMazando , videoUrl: "#" },
  { name: "Mr. Shingi Chinove", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: zimShingiChinove , videoUrl: "#" },
  { name: "Mr. Kamurayi Mambayo", country: "Zimbabwe", treatment: "Hip Replacement", hospital: "Yatharth Hospital", location: "Noida, India", media: zimKamurayiMambayo, videoUrl: "https://www.youtube.com/watch?v=FuX4pQNBNEY" },
  { name: "Florence", country: "Zimbabwe", treatment: "Calcaneal Spur", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", media: zimFlorence, videoUrl: "https://www.youtube.com/watch?v=2UnjdXoTSNo" },
  { name: "Mr. Charles Shava and Liberty Mhlanga", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: zimPatientCard1 , videoUrl: "#" },
  { name: "Mrs. Eugenia", country: "Zimbabwe", treatment: "Total Knee Replacement Surgery", hospital: "Yatharth Super Speciality Hospital, Greater Noida", location: "India", media: zimEugenia },
  { name: "Mrs. Bhunu Letitia Tambudzai", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: zimBhunuLetitia , videoUrl: "#" },
  { name: "Mr. Dennis Goredema", country: "Zimbabwe", treatment: "Eye Treatment", hospital: "The Sight Avenue Eye Hospital", location: "India", media: zimDennisGoredema, videoUrl: "https://www.youtube.com/watch?v=12FGoVnCtzs" },
  { name: "Mrs. Emma Sibanda", country: "Zimbabwe", treatment: "Specialized Care", hospital: "Partner Hospital", location: "India", media: zimPatientCard2 , videoUrl: "#" },
  { name: "Mr. Christopher Muza", country: "Zimbabwe", treatment: "Urology", hospital: "Yatharth Hospital", location: "Noida, India", media: zimChristopherMuza , videoUrl: "https://youtube.com/shorts/ihSPxijUZzc?si=V8HRcLRRWXxabcRp" },

  // Other International
  { name: "Abdullah AI Mamun", country: "Bangladesh", treatment: "Health Checkup", hospital: "Balaji Action Hospital", location: "Paschim Vihar, New Delhi, India", media: otherBangladeshPatient , videoUrl: "https://youtube.com/shorts/m4Ocj1jPiCc?si=-pJEAzSZ2Oe0k2E2" },
];

const FILTERS = [
  { key: "All", label: "All Patients" },
  { key: "Fiji", label: "Fiji" },
  { key: "Mauritius", label: "Mauritius" },
  { key: "Zimbabwe", label: "Zimbabwe" },
  { key: "Bangladesh", label: "Other International" },
];

export default function PatientStoriesPage() {
  const [activeCountry, setActiveCountry] = useState("All");

  const filteredPatients = useMemo(() => {
    if (activeCountry === "All") return PATIENTS;
    return PATIENTS.filter((p) => p.country === activeCountry);
  }, [activeCountry]);

  return (
    <main className="bg-[#F6F9FD] min-h-screen">
      {/* Banner Section */}
      <div className="relative w-full h-[220px] md:h-[290px] bg-gradient-to-r from-[#053161] via-[#1B4F9C] to-[#053161] flex items-center justify-center overflow-hidden">
        <Image
          src={img}
          alt="Patient Success Stories Banner"
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wider uppercase mb-3">
            Ekam Testimonials
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Patient Success Stories
          </h1>
          <p className="text-white/85 text-sm md:text-base mt-2.5 font-light">
            Real recovery moments and journeys of international patients treated in India.
          </p>
        </div>
      </div>

      {/* Filter & 3-Column Cards Grid */}
      <section className="py-12 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {FILTERS.map((tab) => {
            const isActive = activeCountry === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveCountry(tab.key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatients.map((p, idx) => (
            <motion.article
              key={`${p.country}-${p.name}-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.02, 0.25) }}
              className="group relative bg-white rounded-2xl border border-[#DCE5F0] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-950/10 hover:-translate-y-1.5 hover:border-[#1B4F9C]/60 transition-all duration-300 flex flex-col"
            >
              {/* Horizontal Photo with Hover Zoom & Shine */}
              <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                <Image
                  src={p.media}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#053161]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </div>

              {/* Compact Details Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#1B4F9C] bg-[#EEF4FC] px-2.5 py-0.5 rounded-full">
                      {p.country}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700">
                      Verified
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-[#053161] leading-snug mb-3 line-clamp-1 group-hover:text-[#1B4F9C] transition-colors">
                    {p.name}
                  </h2>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-center gap-2 line-clamp-1">
                      <Globe className="w-3.5 h-3.5 text-[#1B4F9C] shrink-0" />
                      <span><strong className="text-slate-800">Country:</strong> {p.country}</span>
                    </p>
                    <p className="flex items-center gap-2 line-clamp-1">
                      <Stethoscope className="w-3.5 h-3.5 text-[#1B4F9C] shrink-0" />
                      <span><strong className="text-slate-800">Treatment:</strong> {p.treatment}</span>
                    </p>
                    <p className="flex items-center gap-2 line-clamp-1">
                      <Building2 className="w-3.5 h-3.5 text-[#1B4F9C] shrink-0" />
                      <span><strong className="text-slate-800">Hospital:</strong> {p.hospital}</span>
                    </p>
                    <p className="flex items-center gap-2 line-clamp-1">
                      <MapPin className="w-3.5 h-3.5 text-[#1B4F9C] shrink-0" />
                      <span><strong className="text-slate-800">Location:</strong> {p.location}</span>
                    </p>
                  </div>
                </div>

                {/* Watch Video Button on Every Card */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  {p.videoUrl ? (
                    <a
                      href={p.videoUrl}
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
      </section>
    </main>
  );
}
