import { mkdirSync, writeFileSync } from "node:fs";

const text = `Find what's missing from list B — Google Sheets, paste in D2:
=UNIQUE(FILTER(A2:A,COUNTIF(B2:B,A2:A)=0,A2:A<>""))

Example (A=Sent, B=Paid, formula spills down D):
A2 INV-101 | B2 INV-102 -> D2 INV-101
A3 INV-102 | B3 INV-104 -> D3 INV-103
A4 INV-103 | B4 (blank)
A5 INV-104 |
Only the unpaid INV-101 and INV-103 spill out.

When to use: reconciling two long lists (sent vs paid, roster vs attendance, stock vs counted) instead of eyeballing 500 rows.

Error checklist:
- #REF! : something sits below D2 blocking the spill. Clear D3:D.
- #N/A : nothing is missing — good news, not a break. UNIQUE already collapses duplicates in A.
- Header in results: ranges must start at row 2, not A1:A.
- Blank rows in output: you dropped the A2:A<>"" condition; put it back.
- Results look backwards: A is the master list, B the check list — swap them and you list the opposite gap.
- A footer/total row under a list counts as an item: cap ranges at the last data row, e.g. A2:A500 and B2:B500.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
