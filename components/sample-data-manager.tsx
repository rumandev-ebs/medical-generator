"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { diagnosisDatabase } from "@/lib/diagnoses-data"

interface Medicine {
  name: string
  dosage: string
  frequency: string
  duration: string
  notes: string
}

interface SampleDataManagerProps {
  onSelectDiagnosis: (diagnosis: string, medicine: Medicine) => void
  onStampUpload: (stamp: string) => void
}

export default function SampleDataManager({ onSelectDiagnosis, onStampUpload }: SampleDataManagerProps) {
  const [expandedDiagnosis, setExpandedDiagnosis] = useState<boolean>(false)

  const handleStampUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        onStampUpload(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="space-y-4 sticky top-8">
      {/* Stamp Upload */}
      <Card className="border-slate-200">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-amber-100 border-b border-amber-200">
          <CardTitle className="text-amber-700">Quick Stamp Upload</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleStampUpload}
            className="block w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
          />
        </CardContent>
      </Card>

      {/* Sample Diagnoses with Auto-Medicines */}
      <Card className="border-slate-200">
        <button onClick={() => setExpandedDiagnosis(!expandedDiagnosis)} className="w-full">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-emerald-100 border-b border-emerald-200 hover:from-emerald-100 hover:to-emerald-200 transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <CardTitle className="text-emerald-700">Sample Diagnoses ({diagnosisDatabase.length})</CardTitle>
              <span className="text-lg">{expandedDiagnosis ? "▲" : "▼"}</span>
            </div>
          </CardHeader>
        </button>
        {expandedDiagnosis && (
          <CardContent className="pt-4 space-y-2 max-h-96 overflow-y-auto">
            {diagnosisDatabase.map((entry, index) => (
              <Button
                key={index}
                onClick={() => onSelectDiagnosis(entry.diagnosis, entry.medicine)}
                variant="outline"
                className="w-full justify-start text-left h-auto whitespace-normal p-3 text-xs border-slate-200 hover:bg-emerald-50"
              >
                <div className="text-left">
                  <div className="font-semibold text-slate-900">{entry.diagnosis}</div>
                  <div className="text-xs text-slate-600 mt-1">
                    → {entry.medicine.name} ({entry.medicine.dosage})
                  </div>
                </div>
              </Button>
            ))}
          </CardContent>
        )}
      </Card>
    </div>
  )
}
