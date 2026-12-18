"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// Banner image
import img from "../../assets/recent/Testimonial.webp";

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
  { name: "Mr. Nitin Nilash Pratap", country: "Fiji", media: fijiNitinPratap },
  { name: "Mr. Sanjeet Kumar", country: "Fiji", media: fijiSanjeetKumar },
  { name: "Mrs. Bimla Wati", country: "Fiji", media: fijiBimlaWati },
  { name: "Mr. Amit Kumar", country: "Fiji", media: fijiAmitKumar },
  { name: "Mr. Keshwan Prasad", country: "Fiji", media: fijiKeshwanPrasad },
  { name: "Mr. Kamal Prakash Nadi", country: "Fiji", media: fijiKamalPrakash },
  { name: "Mr. Narendra Chandra", country: "Fiji", media: fijiNarendraChandra },
  { name: "Mr. Patient Fiji", country: "Fiji", media: fijiPatient },
  { name: "Mr. Satish Chandra", country: "Fiji", media: fijiSatishChandra },
  { name: "Mr. Suresh Chand", country: "Fiji", media: fijiSureshChand },

  // Mauritius
  { name: "Mr. Anand Kumar Chinia", country: "Mauritius", media: mauAnandKumarChinia },
  { name: "Mr. Pravin Bagumbur", country: "Mauritius", media: mauPravinBagumbur },
  { name: "Mr. Robin Bobulal", country: "Mauritius", media: mauRobinBobulal },
  { name: "Ms. Soonita Goorbin", country: "Mauritius", media: mauSoonitaGoorbin },
  { name: "Mauritius Patient", country: "Mauritius", media: mauPatient2 },
  { name: "Mauritius Patient", country: "Mauritius", media: mauPatient1 },
  { name: "Mr. Aziim Ramzan", country: "Mauritius", media: mauAziimRamzan },
  { name: "Mr. Vedanand Prayag", country: "Mauritius", media: mauVedanandPrayag },
  { name: "Mr. Sunilduth Putty", country: "Mauritius", media: mauSunilduthPutty },

  // Zimbabwe
  { name: "Master Kyire", country: "Zimbabwe", media: zimMasterKyire },
  { name: "Zimbabwe Patient", country: "Zimbabwe", media: zimPatient2 },
  { name: "Zimbabwe Patient", country: "Zimbabwe", media: zimPatient1 },
  { name: "Mr. Emanuel Nyanyiwa", country: "Zimbabwe", media: zimEmanuelNyanyiwa },
  { name: "Mr. Esther Mazando", country: "Zimbabwe", media: zimEstherMazando },
  { name: "Mr. Shingi Chinove", country: "Zimbabwe", media: zimShingiChinove },
  { name: "Mr. Kamurayi Mambayo", country: "Zimbabwe", media: zimKamurayiMambayo },
  { name: "Florence", country: "Zimbabwe", media: zimFlorence },
  { name: "Zimbabwe Patient", country: "Zimbabwe", media: zimPatientCard1 },
  { name: "Mrs. Eugenia", country: "Zimbabwe", media: zimEugenia },
  { name: "Mrs. Bhunu Letitia Tambudzai", country: "Zimbabwe", media: zimBhunuLetitia },
  { name: "Mr. Dennis Goredema", country: "Zimbabwe", media: zimDennisGoredema },
  { name: "Zimbabwe Patient", country: "Zimbabwe", media: zimPatientCard2 },
  { name: "Mr. Christopher Muza", country: "Zimbabwe", media: zimChristopherMuza },

  // Other International
  { name: "International Patient", country: "Other International", media: otherBangladeshPatient },
];

const FILTERS = [
  { key: "All", label: "All Patients" },
  { key: "Fiji", label: "Fiji" },
  { key: "Mauritius", label: "Mauritius" },
  { key: "Zimbabwe", label: "Zimbabwe" },
  { key: "Other International", label: "Other International" },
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
      <div className="relative w-full h-[220px] md:h-[300px] bg-gradient-to-r from-[#053161] via-[#1B4F9C] to-[#053161] flex items-center justify-center overflow-hidden">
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

      {/* Filter & Cards Grid */}
      <section className="py-12 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {FILTERS.map((tab) => {
            const isActive = activeCountry === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveCountry(tab.key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#053161] text-white border-[#053161] shadow-md"
                    : "bg-white text-[#053161] border-[#DCE5F0] hover:border-[#1B4F9C]"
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
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.25) }}
              className="bg-white rounded-2xl border border-[#DCE5F0] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                <Image
                  src={p.media}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#1B4F9C] bg-[#EEF4FC] px-2.5 py-0.5 rounded-full mb-2">
                    {p.country}
                  </span>
                  <h2 className="text-lg font-bold text-[#053161] leading-snug">
                    {p.name}
                  </h2>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Facilitated by Ekam</span>
                  <span className="font-semibold text-emerald-700">Verified Story</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
