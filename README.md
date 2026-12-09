# wpfw-portfolio-api

- .NET-versie: 
**10**
- API-stijl en structuur: 
**Minimal API, per feature (Auth, Projects, BlogPosts en Security)**
- Frontend: 
**React met Vite en React Router**
- SQL Server: 
**Lokaal SQL Server Express (backend/appsettings.Development.json), in Docker SQL Server 2022 en op Azure een Azure SQL Database**
- Swagger: **http://localhost:5080/swagger**
- Website: **http://localhost:5173**
- Website in Docker: **http://localhost:8080**
- Website op Azure: **https://portfolio-web.calmtree-7a78b524.switzerlandnorth.azurecontainerapps.io**

## Commandos

1. Migraties: `cd backend` en `dotnet ef database update`
2. API starten: `cd backend` en `dotnet run`
3. React starten: `cd frontend`, `npm install` en `npm run dev`
4. Testen: `cd backend` en `dotnet test`
5. Build: `cd frontend` en `npm run build`

## Docker Compose

1. Kopieer `.env.example` naar `.env` en vul bij `MSSQL_SA_PASSWORD` een eigen wachtwoord in. `.env` staat in `.gitignore`.
2. Starten: `docker compose up -d --build --wait`. Dit start `db` (SQL Server met volume `portfolio-data`), `api` en `web` (Nginx met de React-build).
3. Migraties (vanuit `backend`): `dotnet ef database update --connection "Server=127.0.0.1,1435;Database=PortfolioDb;User Id=sa;Password=JOUW_WACHTWOORD;TrustServerCertificate=True"`
4. Website: **http://localhost:8080**
5. Containers vervangen: `docker compose up -d --force-recreate`. De gegevens blijven in het volume. Niet `docker compose down -v` gebruiken, dat verwijdert het volume.

## Gebruikers en rollen

- Gast: registreer via de website.
- Editor of Admin: voer `backend/scripts/rol-toekennen.sql` uit op de database met de juiste variablen en vervolgens opnieuwe inloggen.
- In Docker: `sqlcmd -S 127.0.0.1,1435 -U sa -P JOUW_WACHTWOORD -d PortfolioDb -i backend/scripts/rol-toekennen.sql`
- Op Azure: zie Database inrichten.

## Koppeling

- Lokaal stuurt React alles onder `/api` via de Vite-proxy door naar de API op poort 5080.
- In Docker en op Azure geeft Nginx in de `web`-container de React-build en stuurt `/api` door naar de `api`-container.
- Inloggen zet een Identity-cookie dat de browser automatisch meestuurt.

## Beveiliging

- Cookies zijn `HttpOnly`, `SameSite=Lax` en buiten Development `Secure`.
- CSRF: React haalt een token op via `GET /api/security/csrf` en stuurt het mee in de header `X-CSRF-TOKEN` bij POST, PUT en DELETE.
- De Data Protection-sleutels staan in de database (tabel `DataProtectionKeys`).
- Connectionstrings staan niet in `appsettings.json`, maar in `appsettings.Development.json`, `.env` en op Azure in een secret.

## Azure

- Resourcegroep `rg-portfolio` met:
  - Container Registry `portfolioacr15316`
  - Container Apps-omgeving `portfolio-env`
  - Container App `portfolio-api` (interne ingress) en `portfolio-web` (publieke HTTPS-ingress)
  - SQL-server `portfolio-sql-15316-austriaeast` met database `PortfolioDb`
- `portfolio-api` heeft het secret `portfolio-db` met de connectionstring en de omgevingsvariabelen `ConnectionStrings__PortfolioDb=secretref:portfolio-db`, `ASPNETCORE_ENVIRONMENT=Production` en `ASPNETCORE_FORWARDEDHEADERS_ENABLED=true`.

### Database inrichten

1. Zet op de SQL-server bij Networking tijdelijk je eigen IP-adres erbij.
2. Migraties (vanuit `backend`): `dotnet ef database update --connection "Server=tcp:portfolio-sql-15316-austriaeast.database.windows.net,1433;Database=PortfolioDb;User ID=portfolioadmin;Password=JOUW_WACHTWOORD;Encrypt=True"`
3. Testrollen: registreer op de website en voer uit: `sqlcmd -S tcp:portfolio-sql-15316-austriaeast.database.windows.net -d PortfolioDb -U portfolioadmin -P JOUW_WACHTWOORD -i backend/scripts/rol-toekennen.sql`. Log daarna opnieuw in.
4. Haal je eigen IP-adres weer weg bij Networking.

## Opnieuw publiceren

- De workflow `.github/workflows/ci-cd.yml` start bij een push naar `main` of handmatig via Actions:
  1. `verify`: `dotnet test` en `npm run build`. Mislukt dit, dan wordt er niets gepubliceerd.
  2. `publish`: bouwt de images `portfolio-api` en `portfolio-web` en zet ze in de registry.
  3. `deploy`: zet beide Container Apps op de nieuwe images.
- GitHub: environment `azure` met de variabelen `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_SUBSCRIPTION_ID`, `RESOURCE_GROUP`, `ACR_NAME`, `ACR_LOGIN_SERVER`, `API_APP` en `WEB_APP`, en de repositoryvariabele `ENABLE_AZURE_DEPLOYMENT=true`.
- Een nieuwe migratie pas je eerst zelf toe op Azure (zie Database inrichten) en daarna push je.

## Uitvoer

`npm run build`:

```
✓ 221 modules transformed.
dist/index.html                    0.48 kB │ gzip:  0.31 kB
dist/assets/index-RIflBv0T.css    29.90 kB │ gzip:  6.32 kB
dist/assets/index-BKbvhLpi.js    308.51 kB │ gzip: 98.67 kB
✓ built in 691ms
```

`dotnet test`:

```
Passed!  - Failed:     0, Passed:    43, Skipped:     0, Total:    43, Duration: 10 s - PortfolioApi.Tests.dll (net10.0)
```
