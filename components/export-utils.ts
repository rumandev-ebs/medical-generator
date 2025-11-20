export const downloadAsText = (content: string, filename: string) => {
  const blob = new Blob([content], { type: "text/plain" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export const downloadAsHTML = (htmlContent: string, filename: string) => {
  const blob = new Blob([htmlContent], { type: "text/html" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename.replace(".docx", ".html")
  link.click()
  URL.revokeObjectURL(url)
}

export const generateDocContent = (formData: any): string => {
  return `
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
${formData.diagnosisList.map((d: any, i: number) => `${i + 1}. ${d.diagnosis}`).join("\n")}

───────────────────────────────────────────────

MEDICINES/PRESCRIPTION
${formData.diagnosisList
  .map((diag: any) =>
    diag.medicines
      .map(
        (med: any) =>
          `${med.name} | ${med.dosage} | ${med.frequency} | Duration: ${med.duration} | Notes: ${med.notes}`,
      )
      .join("\n"),
  )
  .join("\n")}

───────────────────────────────────────────────
Signature/Stamp: _____________________
Doctor: ${formData.stampName}
Registration: ${formData.stampRegisterNo}
  `
}
