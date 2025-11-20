"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { FormData } from "@/app/page"

interface FormEditorProps {
  formData: FormData
  onChange: (data: FormData) => void
}

export default function FormEditor({ formData, onChange }: FormEditorProps) {
  const handleClinicChange = (field: string, value: string) => {
    onChange({
      ...formData,
      clinic: { ...formData.clinic, [field]: value },
    })
  }

  const handlePatientChange = (field: string, value: string) => {
    onChange({
      ...formData,
      patient: { ...formData.patient, [field]: value },
    })
  }

  return (
    <div className="space-y-6">
      {/* Clinic Information */}
      <Card className="border-slate-200">
        <CardHeader className="bg-red-50 border-b border-red-100">
          <CardTitle className="text-red-700">Clinic Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Clinic Name</label>
            <Input
              value={formData.clinic.name}
              onChange={(e) => handleClinicChange("name", e.target.value)}
              placeholder="Enter clinic name"
              className="border-slate-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
            <Textarea
              value={formData.clinic.address}
              onChange={(e) => handleClinicChange("address", e.target.value)}
              placeholder="Enter clinic address"
              className="border-slate-200 resize-none"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
            <Input
              value={formData.clinic.phone}
              onChange={(e) => handleClinicChange("phone", e.target.value)}
              placeholder="Enter phone number"
              className="border-slate-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Urdu Text (نسخہ)</label>
            <Input
              value={formData.clinic.urduText}
              onChange={(e) => handleClinicChange("urduText", e.target.value)}
              placeholder="Enter Urdu text"
              className="border-slate-200"
              dir="rtl"
            />
          </div>
        </CardContent>
      </Card>

      {/* Patient Information */}
      <Card className="border-slate-200">
        <CardHeader className="bg-blue-50 border-b border-blue-100">
          <CardTitle className="text-blue-700">Patient Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Patient Name</label>
            <Input
              value={formData.patient.name}
              onChange={(e) => handlePatientChange("name", e.target.value)}
              placeholder="Enter patient name"
              className="border-slate-200"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Age</label>
              <Input
                value={formData.patient.age}
                onChange={(e) => handlePatientChange("age", e.target.value)}
                placeholder="Enter age"
                className="border-slate-200"
                type="number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
              <Input
                value={formData.patient.date}
                onChange={(e) => handlePatientChange("date", e.target.value)}
                type="date"
                className="border-slate-200"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
