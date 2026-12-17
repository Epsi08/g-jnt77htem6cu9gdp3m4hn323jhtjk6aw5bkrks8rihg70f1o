# Douce Glycémie

Small offline PWA to log blood glucose during pregnancy (gestational diabetes).
Inspired by the visual style of a Dribbble concept; content and targets adapted to French guidelines.

- Default targets: fasting ≤ 0.95 g/L, 2 h after meals ≤ 1.20 g/L (1 h ≤ 1.40), low < 0.60 g/L — editable in Profile.
- Meal timer: "I am starting my meal" starts a countdown to the usual delay (2 h or 1 h, Profile setting). One reading per meal: it can be taken at the other delay, and is judged against its own target, notification when the app is open, .ics calendar reminder for iPhone.
- Screens: onboarding, home (week strip, daily tip, daily curve, readings), logbook table (print/PDF, CSV), stats, profile.
- Also records meals (with an optional photo), insulin (rapid/slow), activity, weight and blood pressure. No thresholds or advice on these.
- Logbook PDF: "Envoyer le PDF" builds a real PDF file and opens the share sheet. Uses jsPDF 2.5.1 and jsPDF-AutoTable 3.8.2 (both MIT), vendored in `vendor/` and loaded only on demand.
- "Guide repas": general meal information with links to public French sources.
- Data stays in the browser (localStorage; meal photos in IndexedDB). JSON backup/restore in Profile, photos optional.
- Meal timer can be started late ("il y a 5 / 10 / 15 / 20 min"); the home screen shows the time since the last meal (up to 6 h).
- Recurring calendar reminders (Profile): one `.ics` with daily events in local time (TZID + VTIMEZONE; floating time in zones with other daylight-saving rules than Europe/Paris), until due date + 2 weeks or 90 days.
- Display preferences (Profile): soft colours without red (on by default; print and PDF keep the standard palette), "Au réveil" instead of "À jeun", larger text, dark mode (auto / light / dark).
- Glucose readings accept optional context tags and a photo of the meter screen. Stats list the meals of the last 14 days next to the reading taken after them (descriptive only).
- Logbook period: 7 / 14 / 30 days or everything, for screen, print and PDF; the PDF starts with a one-line summary.
- After the due date: a card about the postnatal glucose check (CNGOF 2010) and an "archive" backup.
- Run locally: `python3 -m http.server 8765` then open http://localhost:8765
