"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { Medicine, DiagnosisItem } from "@/app/page";

interface DiagnosisSelectorProps {
  diagnoses: Array<{
    id: string;
    level: string;
    name: string;
    medicines: Medicine[];
  }>;
  selectedDiagnoses: DiagnosisItem[];
  onAddDiagnosis: (diagnosis: {
    id: string;
    name: string;
    level: string;
    medicines: Medicine[];
  }) => void;
  onRemoveDiagnosis: (id: string) => void;
}

export default function DiagnosisSelector({
  diagnoses,
  selectedDiagnoses,
  onAddDiagnosis,
  onRemoveDiagnosis,
}: DiagnosisSelectorProps) {
  const [customDiagnosis, setCustomDiagnosis] = useState("");

  const handleAddCustomDiagnosis = () => {
    if (customDiagnosis.trim()) {
      onAddDiagnosis({
        id: `custom-${Date.now()}`,
        name: customDiagnosis,
        level: "basic",
        medicines: [],
      });
      setCustomDiagnosis("");
    }
  };


  console.log("diagnoses", diagnoses)

  return (
    <Card className="border-slate-200">
      <CardHeader className="bg-emerald-50 border-b border-emerald-100">
        <CardTitle className="text-emerald-700">Multiple Diagnoses</CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Add Custom Diagnosis
          </label>
          <div className="flex gap-2">
            <Textarea
              value={customDiagnosis}
              onChange={(e) => setCustomDiagnosis(e.target.value)}
              placeholder="Enter custom diagnosis"
              className="border-slate-200 resize-none"
              rows={2}
            />
            <Button
              onClick={handleAddCustomDiagnosis}
              className="gap-2 bg-emerald-600 hover:bg-emerald-700 h-fit"
            >
              Add
            </Button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select from List
          </label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {diagnoses?.map((diag: any) => (
              <Button
                key={diag.id}
                onClick={() =>{
                  console.log("diag",diag)
                  onAddDiagnosis(diag)}}
                variant="outline"
                className="w-full justify-start text-left h-auto py-2 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                + {diag.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <h4 className="text-sm font-medium text-slate-700 mb-3">
            Selected Diagnoses ({selectedDiagnoses.length})
          </h4>
          <div className="space-y-2">
            {selectedDiagnoses.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-2 p-2 bg-slate-50 rounded-md"
              >
                <div className="flex-1 text-sm text-slate-700">
                  <p className="font-medium">{item.diagnosis}</p>
                  {item.medicines.length > 0 && (
                    <p className="text-xs text-slate-600">
                      {item.medicines.length} medicines
                    </p>
                  )}
                </div>
                <Button
                  onClick={() => onRemoveDiagnosis(item.id)}
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:bg-red-50"
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
