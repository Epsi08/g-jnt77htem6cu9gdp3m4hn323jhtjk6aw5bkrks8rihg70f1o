# Douce Glycémie

Small offline PWA to log blood glucose during pregnancy (gestational diabetes).
Inspired by the visual style of a Dribbble concept; content and targets adapted to French guidelines.

- Default targets: fasting ≤ 0.95 g/L, 2 h after meals ≤ 1.20 g/L (1 h ≤ 1.40), low < 0.60 g/L — editable in Profile.
- Meal timer: "I just finished my meal" starts a 1 h / 2 h countdown, notification when the app is open, .ics calendar reminder for iPhone.
- Screens: onboarding, home (week strip, daily tip, daily curve, readings), logbook table (print/PDF, CSV), stats, profile.
- Also records meals (with an optional photo), insulin (rapid/slow), activity, weight and blood pressure. No thresholds or advice on these.
- Logbook PDF: "Envoyer le PDF" builds a real PDF file and opens the share sheet. Uses jsPDF 2.5.1 and jsPDF-AutoTable 3.8.2 (both MIT), vendored in `vendor/` and loaded only on demand.
- "Guide repas": general meal information with links to public French sources.
- Data stays in the browser (localStorage; meal photos in IndexedDB). JSON backup/restore in Profile, photos optional.
- Run locally: `python3 -m http.server 8765` then open http://localhost:8765
