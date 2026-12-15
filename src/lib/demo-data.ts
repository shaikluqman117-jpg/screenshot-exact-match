export type ReportStatus = "normal" | "low" | "high";

export const reportResults: Array<{
  name: string;
  value: string;
  unit: string;
  range: string;
  status: ReportStatus;
  position: number;
  explanation: string;
}> = [
  { name: "Haemoglobin", value: "10.8", unit: "g/dL", range: "13.0–17.0", status: "low", position: 22, explanation: "Haemoglobin carries oxygen in red blood cells. A low result can have many causes and needs interpretation with symptoms and medical history." },
  { name: "White blood cells", value: "6.4", unit: "10³/µL", range: "4.0–11.0", status: "normal", position: 48, explanation: "White blood cells are part of the immune system. This fictional value sits inside the laboratory's stated reference interval." },
  { name: "Platelets", value: "262", unit: "10³/µL", range: "150–410", status: "normal", position: 55, explanation: "Platelets help with blood clotting. The reference interval matters more than comparing results between different laboratories." },
  { name: "Fasting glucose", value: "112", unit: "mg/dL", range: "70–99", status: "high", position: 82, explanation: "This is a fictional fasting glucose value above the sample reference interval. One result alone does not establish a diagnosis." },
  { name: "Total cholesterol", value: "186", unit: "mg/dL", range: "< 200", status: "normal", position: 62, explanation: "Cholesterol is interpreted alongside the full lipid profile and individual risk factors, not as a single standalone number." },
  { name: "Vitamin D", value: "18", unit: "ng/mL", range: "30–100", status: "low", position: 17, explanation: "This fictional value is below the sample reference interval. A qualified clinician can advise whether follow-up testing is useful." },
];

export type Doctor = {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  location: string;
  experience: string;
  languages: string[];
  nextAvailable: string;
  fee: string;
  bio: string;
};

export const doctors: Doctor[] = [
  { id: "maya-chen", name: "Dr. Maya Chen", initials: "MC", specialty: "Dermatology", location: "Singapore • International demo", experience: "12 years", languages: ["English", "Mandarin"], nextAvailable: "18 Dec • 10:30", fee: "Demo consultation", bio: "Fictional dermatology profile created to demonstrate specialist discovery and appointment flow." },
  { id: "arjun-mehta", name: "Dr. Arjun Mehta", initials: "AM", specialty: "General Medicine", location: "Bengaluru • Demo clinic", experience: "9 years", languages: ["English", "Hindi", "Tamil"], nextAvailable: "18 Dec • 14:00", fee: "Demo consultation", bio: "Fictional general medicine profile for exploring common health concerns and care navigation." },
  { id: "sofia-alvarez", name: "Dr. Sofia Alvarez", initials: "SA", specialty: "Endocrinology", location: "Madrid • International demo", experience: "15 years", languages: ["English", "Spanish"], nextAvailable: "19 Dec • 09:00", fee: "Demo consultation", bio: "Fictional endocrinology profile demonstrating international specialist discovery." },
  { id: "daniel-okafor", name: "Dr. Daniel Okafor", initials: "DO", specialty: "Cardiology", location: "London • International demo", experience: "18 years", languages: ["English"], nextAvailable: "19 Dec • 16:30", fee: "Demo consultation", bio: "Fictional cardiology profile for demonstrating a remote specialist booking journey." },
];

export const vaultRecords = [
  { id: 1, type: "Report", title: "Complete blood count", provider: "Nexa Sample Laboratory", date: "12 Dec 2026", icon: "report" },
  { id: 2, type: "Prescription", title: "Sample prescription", provider: "Demo General Clinic", date: "04 Dec 2026", icon: "prescription" },
  { id: 3, type: "Report", title: "Lipid profile", provider: "Nexa Sample Laboratory", date: "21 Nov 2026", icon: "report" },
  { id: 4, type: "Appointment", title: "General consultation", provider: "Dr. Arjun Mehta • Demo", date: "04 Dec 2026", icon: "appointment" },
];

export const healthTimeline = [
  { date: "12 Dec", title: "Sample blood report added", detail: "Six fictional laboratory values organised in the demo vault." },
  { date: "04 Dec", title: "Demo consultation completed", detail: "General medicine appointment and sample prescription recorded." },
  { date: "28 Nov", title: "Skin photo documented", detail: "A fictional photo entry added for visual comparison over time." },
  { date: "21 Nov", title: "Lipid profile added", detail: "Fictional report stored in the personal health timeline." },
];

export const firstAidTopics = [
  { id: "bleeding", title: "Severe bleeding", summary: "Apply firm, direct pressure and call emergency services.", steps: ["Call your local emergency number or ask someone nearby to call.", "Use a clean cloth or dressing to apply firm, continuous pressure.", "Do not remove a dressing that becomes soaked; add another on top.", "Follow the emergency dispatcher's instructions."] },
  { id: "burns", title: "Minor burns", summary: "Cool with running water; never use ice.", steps: ["Move away from the source of the burn.", "Cool the burn under cool running water for 20 minutes.", "Remove nearby tight items if they are not stuck to the skin.", "Do not use ice, creams or grease. Seek urgent care for severe or extensive burns."] },
  { id: "breathing", title: "Unresponsive & not breathing normally", summary: "Call emergency services and follow CPR instructions.", steps: ["Call your local emergency number immediately and use speakerphone if possible.", "Follow the dispatcher's CPR instructions.", "Send someone for an automated external defibrillator (AED), if available.", "Do not delay emergency help to continue using this app."] },
  { id: "choking", title: "Severe choking", summary: "Call for help and follow dispatcher-guided first aid.", steps: ["If the person cannot breathe, cough or speak, call emergency services.", "Follow the dispatcher's age-appropriate first-aid instructions.", "Techniques differ for adults, children, pregnancy and infants.", "Do not leave the person alone."] },
];
