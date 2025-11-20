"use client";

import { Button } from "@/components/ui/button";
import type { FormData } from "@/app/page";
import { WiMoonWaningCrescent5 } from "react-icons/wi";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface FormPreviewProps {
  formData: FormData;
}

export default function FormPreview({ formData }: FormPreviewProps) {
  const exportToPDF = () => {
    window.print()
  }


  const exportToText = () => {
    const content = `
MEDICAL PRESCRIPTION
${formData.clinic.name}
${formData.clinic.phone}
Address: ${formData.clinic.address}

═══════════════════════════════════════════════

PATIENT INFORMATION
Name: ${formData.patient.name}
Age: ${formData.patient.age}
Date: ${formData.patient.date}

───────────────────────────────────────────────

DIAGNOSES
${formData.diagnosisList.map((d, i) => `${i + 1}. ${d.diagnosis}`).join("\n")}

───────────────────────────────────────────────

MEDICINES/PRESCRIPTION
${formData.diagnosisList
  .map((diag) =>
    diag.medicines
      .map(
        (med) =>
          `${med.name} | ${med.dosage} | ${med.frequency} | Duration: ${med.duration} | Notes: ${med.notes}`
      )
      .join("\n")
  )
  .join("\n")}

───────────────────────────────────────────────
Signature/Stamp: _____________________
Doctor: ${formData.stampName}
Registration: ${formData.stampRegisterNo}
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `prescription-${formData.patient.name}-${
      new Date().toISOString().split("T")[0]
    }.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const shareForm = async () => {
    const shareData = {
      title: "Medical Prescription",
      text: `Prescription for ${formData.patient.name}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("[v0] Share failed:", err);
      }
    }
  };

  return (
    <div>
      {/* Buttons: hidden in print */}
      <div className="print:hidden mb-6 flex gap-3 flex-wrap">
        <Button variant="outline" onClick={() => window.location.reload()}>
          ← Back to Editor
        </Button>
        <Button
          className="gap-2 bg-red-600 hover:bg-red-700"
          onClick={exportToPDF}
        >
          Download PDF
        </Button>
        <Button
          className="gap-2 bg-blue-600 hover:bg-blue-700"
          onClick={exportToText}
        >
          Download as Text
        </Button>
        <Button
          className="gap-2 bg-green-600 hover:bg-green-700"
          onClick={shareForm}
        >
          Share
        </Button>
      </div>

      {/* Prescription Content */}
      <div
        id="prescription"
        className="print-container bg-white p-8 md:p-12 shadow-lg print:shadow-none"
        style={{
          width: "100%",
          minHeight: "100vh",
          boxSizing: "border-box",
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b-2 border-red-600 pb-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 flex items-center justify-center">
              <WiMoonWaningCrescent5 className="w-16 h-16 text-red-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {formData.clinic.name}
              </h1>
              <p className="text-sm text-slate-600">{formData.clinic.phone}</p>
            </div>
          </div>
          <div className="text-right text-xs text-slate-600">
            <p dir="rtl">{formData.clinic.urduText}</p>
          </div>
        </div>

        {/* Patient Info */}
        <div className="grid grid-cols-3 gap-4 mb-6 border-b-2 border-red-600 pb-4">
          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Name:
            </label>
            <div className="border-b border-slate-400 mt-1 min-h-6">
              {formData.patient.name && (
                <span className="text-slate-700">{formData.patient.name}</span>
              )}
            </div>
          </div>
          <div></div>
          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Age:
            </label>
            <div className="border-b border-slate-400 mt-1 min-h-6">
              {formData.patient.age && (
                <span className="text-slate-700">{formData.patient.age}</span>
              )}
            </div>
          </div>
        </div>

        {/* Diagnoses */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-red-600 mb-3">Diagnoses</h3>
          <div className="border-l-4 border-red-600 pl-4 space-y-3">
            {formData.diagnosisList.map((item, idx) => (
              <div key={item.id}>
                <p className="text-slate-700 font-medium">
                  {idx + 1}. {item.diagnosis}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Medicines */}
        <div className="mb-6 overflow-hidden">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Medicines / Prescription
          </h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="text-left px-3 py-2 font-semibold text-slate-700">
                  Medicine
                </th>
                <th className="text-left px-3 py-2 font-semibold text-slate-700">
                  Dosage
                </th>
                <th className="text-left px-3 py-2 font-semibold text-slate-700">
                  Frequency
                </th>
                <th className="text-left px-3 py-2 font-semibold text-slate-700">
                  Duration
                </th>
                <th className="text-left px-3 py-2 font-semibold text-slate-700">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {formData.diagnosisList.flatMap((diag) =>
                diag.medicines.map((medicine, idx) => (
                  <tr key={idx} className="border-b border-slate-200">
                    <td className="px-3 py-3 text-slate-700">
                      {medicine.name}
                    </td>
                    <td className="px-3 py-3 text-slate-700">
                      {medicine.dosage}
                    </td>
                    <td className="px-3 py-3 text-slate-700">
                      {medicine.frequency}
                    </td>
                    <td className="px-3 py-3 text-slate-700">
                      {medicine.duration}
                    </td>
                    <td className="px-3 py-3 text-slate-700">
                      {medicine.notes}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Date and Stamp */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-slate-900 mb-1">
                Date:
              </label>
              <div className="border-b border-slate-400">
                {formData.patient.date && (
                  <span className="text-slate-700">
                    {formData.patient.date}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex space-x-6 items-center">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Signature / Stamp:
            </label>
            {formData.stamp ? (
              <img
                src={formData.stamp || "/placeholder.svg"}
                alt="Clinic stamp"
                className="max-h-24 object-contain"
              />
            ) : (
              <div className="border-b border-slate-400 min-h-16"></div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-red-600 pt-4 text-xs text-slate-600 text-center">
          <p>{formData.clinic.address}</p>
        </div>
      </div>

      {/* Print-specific CSS */}
      <style jsx>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
          .print-hidden {
            display: none !important;
          }
          .print-container {
            page-break-inside: avoid;
            page-break-after: avoid;
            page-break-before: avoid;
            width: 100%;
            height: 100%;
            overflow: hidden;
            transform: scale(0.95);
            transform-origin: top left;
          }
        }
      `}</style>
    </div>
  );
}
