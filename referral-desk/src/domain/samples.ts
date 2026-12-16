export type Sample = {
  id: string
  patient: string
  blurb: string
  text: string
}

export const morning: Sample[] = [
  {
    id: "avery",
    patient: "Avery Quinn",
    blurb: "MRI knee · Northline 09:00",
    text: `FAX
From: Dr. Lena Cho, Harbour Family Medicine
To: Northline Imaging
Re: MRI right knee
Patient: Avery Quinn
DOB: 1992-04-18
Phone: 416-555-0148
Member: PH-10482
When: Tuesday 09:00
Knee pain after a fall. No contrast.`,
  },
  {
    id: "jordan",
    patient: "Jordan Hale",
    blurb: "Same MRI hour",
    text: `FAX
From: Dr. Omar Singh, Queen West Clinic
To: Northline Imaging
Re: MRI left knee
Patient: Jordan Hale
DOB: 1988-11-02
Phone: 416-555-0172
Member: PH-22819
When: Tuesday 09:00
Twisting injury. No contrast.`,
  },
  {
    id: "alex",
    patient: "Alex Muir",
    blurb: "MRI sent where there is no MRI",
    text: `FAX
From: Dr. Helen Ward, King West Neurology
To: Harbour View Imaging
Re: MRI wrist
Patient: Alex Muir
DOB: 1990-07-22
Phone: 416-555-0155
Member: PH-88320
When: Tuesday 09:00
Fall on an outstretched hand. No contrast.`,
  },
  {
    id: "sam",
    patient: "Sam Okonkwo",
    blurb: "Contrast MRI, allergy stated",
    text: `FAX
From: Dr. Helen Ward, King West Neurology
To: Northline Imaging
Re: MRI brain with contrast
Patient: Sam Okonkwo
DOB: 1974-02-09
Phone: 416-555-0133
Member: PH-44190
When: Tuesday 11:00
Headaches for three months. Allergy to gadolinium.`,
  },
  {
    id: "riley",
    patient: "Riley Chen",
    blurb: "CT sent to an ultrasound site",
    text: `FAX
From: Dr. Omar Singh, Queen West Clinic
To: Harbour View Imaging
Re: CT chest
Patient: Riley Chen
DOB: 1995-08-21
Phone: 416-555-0160
Member: PH-55201
When: Tuesday 10:00
Cough for six weeks.`,
  },
  {
    id: "avery-again",
    patient: "Avery Quinn",
    blurb: "Same fax, sent again",
    text: `FAX
From: Dr. Lena Cho, Harbour Family Medicine
To: Northline Imaging
Re: MRI right knee
Patient: Avery Quinn
DOB: 1992-04-18
Phone: 416-555-0148
Member: PH-10482
When: Tuesday 09:00
Knee pain after a fall. No contrast.`,
  },
  {
    id: "mina",
    patient: "Mina Patel",
    blurb: "Ultrasound abdomen · 11:00",
    text: `FAX
From: Dr. Priya Nair, Danforth Practice
To: Harbour View Imaging
Re: Ultrasound abdomen
Patient: Mina Patel
DOB: 1979-06-30
Phone: 416-555-0194
Member: PH-33014
When: Tuesday 11:00
Right upper quadrant pain.`,
  },
  {
    id: "casey",
    patient: "Casey Brooks",
    blurb: "Contrast MRI, no allergy",
    text: `FAX
From: Dr. Lena Cho, Harbour Family Medicine
To: Northline Imaging
Re: MRI lumbar spine with contrast
Patient: Casey Brooks
DOB: 1986-12-03
Phone: 416-555-0188
Member: PH-77110
When: Tuesday 11:00
Leg pain. No allergy stated.`,
  },
]

export const extraSamples: Sample[] = [
  {
    id: "noah",
    patient: "Noah Berg",
    blurb: "Coverage inactive",
    text: `FAX
From: Dr. Priya Nair, Danforth Practice
To: Harbour View Imaging
Re: X-ray chest
Patient: Noah Berg
DOB: 1968-03-14
Phone: 416-555-0119
Member: PH-66008
When: Tuesday 08:00
Cough. Outpatient film.`,
  },
  {
    id: "incomplete",
    patient: "Incomplete fax",
    blurb: "No patient name",
    text: `FAX
To: Northline Imaging
Re: CT chest
When: Tuesday 10:00
Please book.`,
  },
]
