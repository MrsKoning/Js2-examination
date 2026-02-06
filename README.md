EXAMINIATION B – ReactSPA-projekt

av Eva Maria Köning

Jag har byggt en React-baserad Single Page Application (SPA) och använt mig av JavaScript.

När man besöker hemsidan så får man en kort presentation av företaget och dess expertisområden. Trycker man sig vidare till "Om oss" får man veta lite mer om företaget och dom som arbetar på byrån. Slutligen kan man om man går in på "kontata oss"-sidan kontakta byrån via ett formulär.

Sidan använder routing med ReactRouter och hämtar med useStateaktuellt väder från openweathermap.org/api

Projektet är byggt med Vitemed fokus på
komponentbaserad utveckling, API-hantering (väder-API) och användning av React Hooks.

---

Installation och start av projektet

1. Öppna terminalen i Visual Code och kör följande kommando:
2. Klona repot ➡️ git clone [<repo-url>](https://github.com/MrsKoning/Js2-examination.git)
3. Gå in i projektmappen ➡️ cd Js2-examination
4. Installera NPM ➡️ npm install
5. Starta servern ➡️ npm run dev
6. När servern körs visas en lokal adress i terminalen.
   Öppna webbläsaren och gå till:
   ....//localhost:51xx/ (kan hända att du får andra siffror i slutet av länken)

---

Uppfyllda krav (Checklista)
G-krav
✅ React SPA med client-side routing (React Router)

✅ Minst 3 routes/views (Home, About, Contact + NotFound)

✅ Navigation sker med NavLink

✅ Appen består av flera komponenter (inte allt i App/main)

✅ Props används (ex: SiteFooter tar emot pros som visar året)

✅ useState används i ett kontrollerat kontaktformulär (contact.jsx)

✅ Data hämtas från API med fetch i useEffect (Weather-komponenten)

✅ Loading-state och enkel felhantering finns

✅ Hämtad data visas i UI

```

```
