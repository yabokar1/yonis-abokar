# Referral desk

A small TypeScript desk for synthetic imaging referrals. Paste a fax, and the desk reads the patient, exam, and site, opens an order, and claims one scanner hour. A second patient cannot take that same hour.

The patients, physicians, and clinics in the samples are fictional. This project is not part of any hospital system.

## Run

```bash
npm install
npm test
npm run dev
```

The public page is https://yabokar1.github.io/yonis-abokar/referral-desk/

Load Avery Quinn, run intake, then load Jordan Hale and run intake again. Jordan is refused because the Northline MRI at Tuesday 09:00 is already claimed. Mina Patel still books, because that hour is a different scanner.

## What a run records

1. Received
2. Parsed
3. Order created
4. Slot claimed, or slot refused
5. Reminder queued, only after a claim

An incomplete fax is held. It does not open an order and does not change the board.
