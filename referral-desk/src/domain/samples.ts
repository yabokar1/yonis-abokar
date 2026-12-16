export type Sample = {
  id: string
  label: string
  text: string
}

export const samples: Sample[] = [
  {
    id: "avery",
    label: "Avery Quinn · MRI",
    text: `FAX
From: Dr. Lena Cho, Harbour Family Medicine
To: Northline Imaging
Re: MRI right knee
Patient: Avery Quinn
DOB: 1992-04-18
Phone: 416-555-0148
When: Tuesday 09:00
Knee pain after a fall. No contrast.`,
  },
  {
    id: "jordan",
    label: "Jordan Hale · same hour",
    text: `FAX
From: Dr. Omar Singh, Queen West Clinic
To: Northline Imaging
Re: MRI left knee
Patient: Jordan Hale
DOB: 1988-11-02
Phone: 416-555-0172
When: Tuesday 09:00
Twisting injury. No contrast.`,
  },
  {
    id: "mina",
    label: "Mina Patel · ultrasound",
    text: `FAX
From: Dr. Priya Nair, Danforth Practice
To: Harbour View Imaging
Re: Ultrasound abdomen
Patient: Mina Patel
DOB: 1979-06-30
Phone: 416-555-0194
When: Tuesday 11:00
Right upper quadrant pain.`,
  },
]

export const incompleteSample: Sample = {
  id: "incomplete",
  label: "Incomplete fax",
  text: `FAX
To: Northline Imaging
Re: CT chest
When: Tuesday 10:00
Please book.`,
}
