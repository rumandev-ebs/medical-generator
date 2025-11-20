"use client";

import { useState } from "react";
import FormEditor from "@/components/form-editor";
import FormPreview from "@/components/form-preview";
import StampGenerator from "@/components/stamp-generator";
import DiagnosisSelector from "@/components/diagnosis-selector";
import { Button } from "@/components/ui/button";
import { diagnosesData } from "@/lib/diagnoses-data";

export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes: string;
}

export interface DiagnosisItem {
  id: string;
  diagnosis: string;
  level:string
  medicines: Medicine[];
}

export interface FormData {
  clinic: {
    name: string;
    address: string;
    phone: string;
    urduText: string;
  };
  patient: {
    name: string;
    age: string;
    date: string;
  };
  diagnosisList: DiagnosisItem[];
  stampName: string;
  stampRegisterNo: string;
  stamp: string;
  previousForms: FormData[];
}

const defaultFormData: FormData = {
  clinic: {
    name: "Rahat Poly Clinic (Welfare)",
    address:
      "Sher Shah Colony, Near Jamia Masjid Muhammadi, Raiwind Road, Lahore",
    phone: "+92-42-xxxxx",
    urduText: "نسخہ پرانے نام",
  },
  patient: {
    name: "",
    age: "",
    date: new Date().toISOString().split("T")[0],
  },
  diagnosisList: [],
  stampName: "Dr. Ahmad",
  stampRegisterNo: "PKM-12345",
  stamp: "",
  previousForms: [],
};

export default function Home() {
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [showPreview, setShowPreview] = useState(false);

  const handleExportPDF = () => {
    window.print();
  };

  const handleAddDiagnosis = (diagnosis: {
    level: string;
    id: string;
    name: string;
    medicines: Medicine[];
  }) => {
    console.log("addd new one ", diagnosis)
    const newDiagnosis: DiagnosisItem = {
      id: `${diagnosis.id}-${Date.now()}`,
      diagnosis: diagnosis.name,
      medicines: diagnosis.medicines,
      level: diagnosis.level,
    };
    setFormData({
      ...formData,
      diagnosisList: [...formData.diagnosisList, newDiagnosis],
    });
  };

  const handleRemoveDiagnosis = (id: string) => {
    setFormData({
      ...formData,
      diagnosisList: formData.diagnosisList.filter((d) => d.id !== id),
    });
  };

  const handleStampChange = (
    stamp: string,
    name: string,
    registerNo: string
  ) => {
    setFormData({
      ...formData,
      stamp,
      stampName: name,
      stampRegisterNo: registerNo,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 print:hidden">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">
                Medical Prescription Form
              </h1>
              <p className="text-slate-600">
                Create, edit, and export professional medical prescription forms
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowPreview(!showPreview)}
              >
                {showPreview ? "← Edit" : "Preview →"}
              </Button>
              <Button
                size="lg"
                className="gap-2 bg-red-600 hover:bg-red-700"
                onClick={handleExportPDF}
              >
                Download PDF
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        {!showPreview ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form Editor */}
            <div className="lg:col-span-2">
              <FormEditor formData={formData} onChange={setFormData} />
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              <StampGenerator
                stampName={formData.stampName}
                stampRegisterNo={formData.stampRegisterNo}
                stamp={formData.stamp}
                onChange={handleStampChange}
              />
              <DiagnosisSelector
                diagnoses={diagnosesData}
                selectedDiagnoses={formData.diagnosisList}
                onAddDiagnosis={handleAddDiagnosis}
                onRemoveDiagnosis={handleRemoveDiagnosis}
              />
            </div>
          </div>
        ) : (
          <FormPreview formData={formData} />
        )}
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            background: white;
            padding: 0;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
