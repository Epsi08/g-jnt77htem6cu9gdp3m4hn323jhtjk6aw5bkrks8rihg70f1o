# Douce Glycémie

Small offline PWA to log blood glucose during pregnancy (gestational diabetes).
Inspired by the visual style of a Dribbble concept; content and targets adapted to French guidelines.

- Default targets: fasting ≤ 0.95 g/L, 2 h after meals ≤ 1.20 g/L (1 h ≤ 1.40), low < 0.60 g/L — editable in Profile.
- Meal timer: "I just finished my meal" starts a 1 h / 2 h countdown, notification when the app is open, .ics calendar reminder for iPhone.
- Screens: onboarding, home (week strip, daily tip, daily curve, readings), logbook table (print/PDF, CSV), stats, profile.
- Data stays in the browser (localStorage). JSON backup/restore in Profile.
- Run locally: `python3 -m http.server 8765` then open http://localhost:8765
