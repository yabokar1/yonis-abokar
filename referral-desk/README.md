# Referral desk

A Tuesday morning of synthetic imaging faxes. The desk reads each fax and makes one decision: book the scanner hour, move the patient to an open hour, or hold the fax. Every decision includes the reason. A held fax does not take a scanner hour. The same exam faxed twice stays one order.

The patients, physicians, clinics, and member ids are fictional. This project is not part of any hospital system.

## Run

```bash
npm install
npm test
npm run dev
```

The public page is https://yabokar1.github.io/yonis-abokar/referral-desk/

Press **Run the morning**. Arrival order is the rule: the first fax to claim an hour keeps it.

| Fax | What is wrong, or not | Decision |
| --- | --- | --- |
| Avery Quinn | MRI knee, coverage active, no contrast | Booked at Northline MRI, Tue 09:00 |
| Jordan Hale | Asks for that same hour | Moved to Northline MRI, Tue 10:00 |
| Alex Muir | MRI addressed to a site with no MRI, and Northline 09:00 is taken | Moved to Eastline MRI, Tue 09:00 |
| Sam Okonkwo | MRI with contrast, allergy to gadolinium | Held. 11:00 stays open |
| Riley Chen | CT addressed to a site with no CT | Moved to Northline CT, Tue 10:00 |
| Avery Quinn again | The same exam is already open | Duplicate of ORD-1001 |
| Mina Patel | Ultrasound at a different site | Booked at Harbour View, Tue 11:00 |
| Casey Brooks | Contrast MRI, no allergy stated | Booked at the hour Sam did not take |

Two extra faxes sit under the list. One has inactive coverage. One is missing the patient. Neither takes a slot. A pasted fax is decided against the board as it stands.
