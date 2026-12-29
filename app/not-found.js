"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Home,
  Phone,
  ArrowRight,
  Stethoscope,
  SearchX,
  Paperclip,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function NotFound() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    country: "",
    whatsapp: "",
    treatment: "",
    condition: "",
    reportFile: null,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, reportFile: e.target.files[0] }));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const whatsappMessage = `Hello Ekam Health Services,%0A%0A*New Enquiry from 404 Page:*%0A- Full Name: ${encodeURIComponent(
      formData.fullName
    )}%0A- Country: ${encodeURIComponent(
      formData.country
    )}%0A- WhatsApp: ${encodeURIComponent(
      formData.whatsapp
    )}%0A- Treatment Needed: ${encodeURIComponent(
      formData.treatment
    )}%0A- Condition: ${encodeURIComponent(formData.condition || "N/A")}`;

    const whatsappUrl = `https://wa.me/919990205353?text=${whatsappMessage}`;

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.fullName);
      formDataToSend.append(
        "phone",
        `(${formData.country}) ${formData.whatsapp}`
      );
      formDataToSend.append("email", "patient@ekamcure.com");
      formDataToSend.append(
        "message",
        `Treatment Needed: ${formData.treatment}\nCondition: ${
          formData.condition || "N/A"
        }`
      );
      if (formData.reportFile) {
        formDataToSend.append("report", formData.reportFile);
      }
      formDataToSend.append(
        "pageUrl",
        typeof window !== "undefined" ? window.location.href : "/404"
      );

      const res = await fetch("/api/send", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await res.json();

      if (res.ok && data.success) {
        window.open(whatsappUrl, "_blank");
        router.push("/contact/thank-you");
      } else {
        alert(data.message || "Failed to send message.");
      }
    } catch (err) {
      console.error("404 FORM ERROR:", err);
      window.open(whatsappUrl, "_blank");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-[80vh] bg-[#F6F9FD] py-14 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: 404 Message & Quick Navigation */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#DCE5F0] shadow-xl p-8 sm:p-10 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-blue-50 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-cyan-50 blur-2xl" />

          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-[#EEF4FC] border border-[#DCE5F0] text-[#053161] flex items-center justify-center mb-5 shadow-sm">
              <SearchX className="w-8 h-8 text-[#1B4F9C]" />
            </div>

            <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 text-[#1B4F9C] text-xs font-bold tracking-widest uppercase mb-3">
              Error 404
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#053161] tracking-tight mb-3">
              Page Not Found
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-7">
              The page you are looking for might have been moved, renamed, or
              doesn&apos;t exist. You can go back to the home page, contact our
              team, or submit your medical reports in the form on the right for a
              free treatment plan.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-9">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#053161] hover:bg-[#1B4F9C] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300"
              >
                <Home className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-blue-50 text-[#053161] border border-[#053161]/25 hover:border-[#1B4F9C] font-semibold text-sm transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
                <span>Contact Us</span>
              </Link>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Popular Pages
              </p>
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium">
                <Link
                  href="/treatments"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-[#EEF4FC] text-[#053161] border border-slate-200 transition-colors"
                >
                  <Stethoscope className="w-3.5 h-3.5 text-[#1B4F9C]" />
                  <span>Treatments</span>
                </Link>
                <Link
                  href="/top-hospitals"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-[#EEF4FC] text-[#053161] border border-slate-200 transition-colors"
                >
                  <span>Top Hospitals</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1B4F9C]" />
                </Link>
                <Link
                  href="/patient-story"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-[#EEF4FC] text-[#053161] border border-slate-200 transition-colors"
                >
                  <span>Patient Stories</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1B4F9C]" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Working Lead Form (Same flow as Home Page) */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#DCE5F0] text-gray-800 relative">
            <div className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm mb-3">
              Fast Response
            </div>

            <h2 className="text-2xl font-extrabold text-[#053161] mb-1">
              Get your free quote
            </h2>
            <p className="text-xs text-gray-500 mb-5">
              Share your details and medical condition for a customized treatment
              plan.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-600 text-sm bg-gray-50/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleInputChange}
                    placeholder="e.g. Zimbabwe, Fiji"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-600 text-sm bg-gray-50/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    WhatsApp No. *
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    placeholder="+263 XXX XXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-600 text-sm bg-gray-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                  Treatment Needed *
                </label>
                <select
                  name="treatment"
                  required
                  value={formData.treatment}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-600 text-sm bg-gray-50/50 text-gray-700"
                >
                  <option value="">Select Treatment</option>
                  <option value="Prostate Cancer Treatment">
                    Prostate Cancer Treatment
                  </option>
                  <option value="Breast Cancer Treatment">
                    Breast Cancer Treatment
                  </option>
                  <option value="IVF & Fertility Treatment">
                    IVF &amp; Fertility Treatment
                  </option>
                  <option value="Heart Valve / Cardiac Surgery">
                    Heart Valve / Cardiac Surgery
                  </option>
                  <option value="Kidney Transplant">Kidney Transplant</option>
                  <option value="Knee / Hip Replacement">
                    Knee / Hip Replacement
                  </option>
                  <option value="Spine Surgery">Spine Surgery</option>
                  <option value="Glaucoma / Eye Surgery">
                    Glaucoma / Eye Surgery
                  </option>
                  <option value="Other Medical Treatment">
                    Other Medical Treatment
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                  Describe Condition (Optional)
                </label>
                <textarea
                  name="condition"
                  rows="2"
                  value={formData.condition}
                  onChange={handleInputChange}
                  placeholder="Briefly describe symptoms or diagnosis..."
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-600 text-sm bg-gray-50/50 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                  Upload Medical Reports (Optional)
                </label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 transition cursor-pointer">
                  <Paperclip className="text-gray-400 w-4 h-4 shrink-0" />
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    className="w-full text-xs text-gray-500 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                  />
                </div>
                {formData.reportFile && (
                  <p className="text-[11px] text-emerald-600 mt-1 font-medium">
                    Selected: {formData.reportFile.name}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-base hover:scale-[1.02] disabled:opacity-75 cursor-pointer"
              >
                {loading ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <FaWhatsapp className="text-xl" />
                    <span>Send on WhatsApp</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-gray-500 leading-relaxed pt-1">
                You can share reports on WhatsApp after sending. Your details stay
                private.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
