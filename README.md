# wpfw-portfolio-api

- .NET-versie: 
**10**
- API-stijl en structuur: 
**Minimal API, per feature (Auth, Projects en BlogPosts)**
- Frontend: 
**React met Vite en React Router**
- SQL Server: 
**SQL Server Express, connectionstring uit backend/appsettings.json**
- Swagger: **http://localhost:5080/swagger**
- Website: **http://localhost:5173**

## Commandos

1. Migraties: `cd backend` en `dotnet ef database update`
2. API starten: `cd backend` en `dotnet run`
3. React starten: `cd frontend`, `npm install` en `npm run dev`
4. Testen: `cd backend` en `dotnet test`
5. Build: `cd frontend` en `npm run build`

## Gebruikers en rollen

- Gast: registreer via de website.
- Editor of Admin: voer `backend/scripts/rol-toekennen.sql` uit op de database met de juiste variablen en vervolgens opnieuwe inloggen.

## Koppeling

- React stuurt alles onder `/api` via de Vite-proxy door naar de API op poort 5080. De API praat via EF Core met SQL Server.
- Inloggen zet een Identity-cookie dat de browser automatisch meestuurt. Er staan geen wachtwoorden of tokens in de frontend.

## Voor deployment

- Cookie alleen over HTTPS (`Secure`) en `SameSite` goed instellen.
- CORS met credentials als frontend en API op verschillende domeinen staan.
- CSRF-bescherming met een antiforgery-token voor POST, PUT en DELETE.

## Uitvoer

`npm run build`:

```
✓ 108 modules transformed.
dist/index.html                  0.38 kB │ gzip:  0.26 kB
dist/assets/index-Bhx-7zov.js  271.04 kB │ gzip: 84.34 kB
✓ built in 135ms
```

`dotnet test`:

```
Passed!  - Failed:     0, Passed:    43, Skipped:     0, Total:    43, Duration: 13 s - PortfolioApi.Tests.dll (net10.0)
```
