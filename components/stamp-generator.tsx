"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface StampGeneratorProps {
  stampName: string
  stampRegisterNo: string
  stamp: string
  onChange: (stamp: string, name: string, registerNo: string) => void
}

export default function StampGenerator({ stampName, stampRegisterNo, stamp, onChange }: StampGeneratorProps) {
  const [tempName, setTempName] = useState(stampName)
  const [tempRegisterNo, setTempRegisterNo] = useState(stampRegisterNo)

  const handleNameChange = (value: string) => {
    setTempName(value)
    onChange(stamp, value, tempRegisterNo)
  }

  const handleRegisterNoChange = (value: string) => {
    setTempRegisterNo(value)
    onChange(stamp, tempName, value)
  }

  const handleStampUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        onChange(reader.result as string, tempName, tempRegisterNo)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateTextStamp = () => {
    const canvas = document.createElement("canvas")
    canvas.width = 300
    canvas.height = 150
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = "#f0f0f0"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = "#dc2626"
    ctx.lineWidth = 2
    ctx.strokeRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = "#1f2937"
    ctx.font = "bold 20px Arial"
    ctx.textAlign = "center"
    ctx.fillText(tempName, canvas.width / 2, 50)

    ctx.font = "16px Arial"
    ctx.fillStyle = "#666"
    ctx.fillText(`Reg: ${tempRegisterNo}`, canvas.width / 2, 80)

    ctx.font = "12px Arial"
    ctx.fillStyle = "#999"
    ctx.fillText(new Date().toLocaleDateString(), canvas.width / 2, 110)

    onChange(canvas.toDataURL(), tempName, tempRegisterNo)
  }

  return (
    <Card className="border-slate-200">
      <CardHeader className="bg-amber-50 border-b border-amber-100">
        <CardTitle className="text-amber-700">Stamp Generator</CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Doctor/Staff Name</label>
          <Input
            value={tempName}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="e.g., Dr. Ahmad"
            className="border-slate-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Registration Number</label>
          <Input
            value={tempRegisterNo}
            onChange={(e) => handleRegisterNoChange(e.target.value)}
            placeholder="e.g., PKM-12345"
            className="border-slate-200"
          />
        </div>

        <Button onClick={generateTextStamp} className="w-full gap-2 bg-amber-600 hover:bg-amber-700">
          Generate Text Stamp
        </Button>

        <div className="border-t border-slate-200 pt-4">
          <label className="block text-sm font-medium text-slate-700 mb-3">Or Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleStampUpload}
            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100"
          />
        </div>

        {stamp && (
          <div>
            <p className="text-sm text-slate-600 mb-2">Stamp Preview:</p>
            <img
              src={stamp || "/placeholder.svg"}
              alt="Stamp preview"
              className="max-h-24 border border-slate-200 rounded-md"
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
