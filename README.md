<div align="center">

<img src="docs/banner.svg" alt="LiftLog — Krafttraining, Progression & Ernährung" width="100%" />

<br />
<br />

<a href="https://liftlog-gules-three.vercel.app">
  <img src="https://img.shields.io/badge/Live%20App%20öffnen-18E0FF?style=for-the-badge&logo=vercel&logoColor=000000" alt="Live App öffnen" />
</a>
<a href="https://github.com/JR-45/liftlog/actions/workflows/ci.yml">
  <img src="https://img.shields.io/github/actions/workflow/status/JR-45/liftlog/ci.yml?branch=main&style=for-the-badge&label=CI%20%26%20pgTAP&logo=githubactions&logoColor=white" alt="CI Status" />
</a>
<a href="https://github.com/JR-45/liftlog/issues">
  <img src="https://img.shields.io/github/issues/JR-45/liftlog?style=for-the-badge&color=0D1117&labelColor=161B22&label=Issues" alt="Offene Issues" />
</a>

<br />

![React 19](https://img.shields.io/badge/React_19-0D1117?style=flat-square&logo=react&logoColor=18E0FF)
![TypeScript](https://img.shields.io/badge/TypeScript-0D1117?style=flat-square&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-0D1117?style=flat-square&logo=vite&logoColor=646CFF)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-0D1117?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Supabase](https://img.shields.io/badge/Supabase_Postgres_%26_Auth-0D1117?style=flat-square&logo=supabase&logoColor=3ECF8E)
![Bun](https://img.shields.io/badge/Bun-0D1117?style=flat-square&logo=bun&logoColor=FBF0DF)
![Vitest](https://img.shields.io/badge/Vitest_%2B_pgTAP-0D1117?style=flat-square&logo=vitest&logoColor=6E9F18)

<p>
  <a href="#features">Features</a> •
  <a href="#architektur">Architektur</a> •
  <a href="#schnellstart">Schnellstart</a> •
  <a href="#befehle">Befehle</a> •
  <a href="#datenbank--sicherheit">Datenbank &amp; Sicherheit</a> •
  <a href="#dokumentation">Dokumentation</a> •
  <a href="#mitarbeiten">Mitarbeiten</a>
</p>

</div>

---

**LiftLog** ist eine mobile-first **Progressive Web App (PWA)** für iPhone, Tablet und Laptop — gebaut für konzentriertes Krafttraining, messbare Progression und smartes Ernährungstracking ohne überladene Menüs oder Tracking-Werbung.

> [!TIP]
> **Ruhiges Design, maximale Klarheit:** Dunkel- und Hellmodus automatisch nach System, eine Akzentfarbe (**Ice Cyan `#18E0FF`**), Touch-Flächen ab 44 px, sichere Bildschirmränder (`safe-area-inset`) und Offline-Entwürfe für Sätze im `localStorage`.

---

## Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏋️ Training &amp; Doppelte Progression</h3>
      <p>
        Sätze mit Gewicht, <b>Gewichtshilfe</b> (invertierte Progression), Wiederholungen, Sekunden-Halteübungen, Zirkeltraining (<i>Kettlebell Complex</i>) oder Cardio erfassen. Automatische <b>„Geschafft?“</b>-Progression, Trainings-Stoppuhr, Hintergrund-Pausentimer, Wochen-Streak und <b>144 Übungs-Anleitungen</b> mit 2-Phasen-Animationen &amp; Zielmuskeln.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>📅 2-Minuten-Onboarding &amp; Wochenplanung</h3>
      <p>
        Geführtes Onboarding für <b>Gym, Home, Bodyweight &amp; Calisthenics</b> inkl. Mobility- und Cardio-Option. Im Plan-Editor trennt LiftLog sauber zwischen <b>Wochenvorlage</b> und individueller <b>Wochenplanung</b> — Tage lassen sich flexibel verschieben oder als Ruhetag setzen.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🥗 Ernährung, KI-Scanner &amp; Supplemente</h3>
      <p>
        Modernes Kalorien-Donut- &amp; Makro-Dashboard mit automatisch aus dem Profil berechneten Zielen und <b>WHO-10%-Zuckerlimit</b>. Mahlzeiten per <b>Google Gemini Fotoanalyse</b>, <b>Barcode-Scanner</b> (ZXing WASM + Open Food Facts) oder <b>Lebensmittelsuche</b> eintragen — plus täglicher Supplement-Tracker mit <b>Einnahme-Streak</b>.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>⌚ Apple Watch &amp; GPS-Cardio</h3>
      <p>
        Tägliche Aktivitätsdaten (aktive Kalorien, Trainingsminuten, Schritte) landen per mitgeliefertem <b>iOS-Kurzbefehl</b> sicher in LiftLog. Outdoor-Ausdauer (Joggen, Radfahren, Wandern) trackt Distanz und Pace direkt über <b>GPS</b>.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📊 Statistik, Körperdaten &amp; Export</h3>
      <p>
        Monatskalender mit Markierungen (<i>Krank, Urlaub, Verschoben</i>), Trainingsbilanz-Diagramm, Fortschrittskurven pro Übung, Gewichtsverlauf, <b>PRs &amp; geschätztes 1RM</b>, Körperanalyse (BMI, FFMI, BMR/TDEE, Zielgewicht-Tempo) sowie vollständiger <b>CSV-Export</b>.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>🔐 Social (Opt-In) &amp; Zero-Trust-Sicherheit</h3>
      <p>
        Profile sind standardmäßig privat und freiwillig sichtbar. Wer möchte, teilt Gym-Tage und Trainingsplan über <b>Folgeanfragen</b>. Alle persönlichen und Gesundheitsdaten liegen strikt in <b>Owner-Only-RLS-Tabellen</b> mit zusammengesetzten Fremdschlüsseln und vollständiger Konto-Löschung.
      </p>
    </td>
  </tr>
</table>

---

## Architektur

LiftLog trennt reine Geschäftslogik, Datenzugriff und Oberfläche strikt in vier Schichten — ohne eigenen Custom-Backend-Server:

```mermaid
flowchart LR
    UI["PWA Frontend\nReact 19 · Tailwind 4\nsrc/features/*/*.tsx"]
    DOMAIN["Pure Domain Layer\nReine Logik · 37 Vitest-Suites\nsrc/domain/"]
    API["Feature API Layer\nTypisierter Datenzugriff\nsrc/features/*/api.ts"]
    SB[("Supabase\nAuth PKCE · Postgres RLS\nRPCs & Edge Functions")]
    EXT["Externe Dienste\nGoogle Gemini · Open Food Facts\nApple Health Shortcut"]

    UI --> DOMAIN
    UI --> API
    API --> SB
    SB <--> EXT
```

<details>
<summary><b>📁 Projektstruktur im Detail anzeigen</b></summary>

<br />

| Pfad | Verantwortung |
|---|---|
| `src/domain/` | Reine Geschäftslogik ohne React/Supabase (Progression, Sätze, Körperanalyse, Ernährung, Kalender, Timer, 144 Übungs-Guides) — vollständig getestet mit **Vitest** |
| `src/features/auth/` | E-Mail/Passwort-Auth mit **PKCE**, E-Mail-Bestätigung, Passwort-Reset und Konto-Löschung |
| `src/features/onboarding/` | Geführtes 2-Minuten-Onboarding mit Plan-Generator |
| `src/features/workout/` | Trainingstag, Satzzeilen, Stoppuhr, Pausentimer, GPS-Cardio, Zirkel, Wochenplanung & Übungs-Animationen |
| `src/features/plan/` | Wochenvorlage & Plan-Editor mit Katalog |
| `src/features/nutrition/` | Kalorien-/Makro-Dashboard, Gemini-Fotoanalyse, Barcode-Scanner, Lebensmittelsuche & Supplement-Streak |
| `src/features/stats/` | Trainingskalender, Monatsbilanz, Übungs-Fortschritt, Gewichtsverlauf & CSV-Export |
| `src/features/profile/` | Athleten-Profil, Avatar, Körperdaten, PRs/1RM & Apple-Watch-Synchronisation |
| `src/features/social/` | Opt-In-Profile, Mitgliedersuche, Folgeanfragen & geteilte Trainingspläne |
| `src/lib/` | Supabase-Client (inkl. LAN-URL-Auflösung), gemeinsame UI-Bausteine (`ui.ts`), Icons & generierte DB-Typen |
| `supabase/migrations/` | Append-only SQL-Migrationen (Owner-RLS, zusammengesetzte FKs, `security invoker`-RPCs) |
| `supabase/functions/` | Geschützte Deno Edge Functions (`food-scan` für Gemini, `food-search` für Open Food Facts) |
| `supabase/tests/` | 26 **pgTAP**-Datenbanktests inkl. automatischer RLS-Pflichtprüfung für alle Tabellen |
| `docs/` | Fach- und Sicherheitsdokumentation sowie PlantUML-Diagramme |

</details>

---

## Schnellstart

Voraussetzungen: [**Bun**](https://bun.sh) und [**Docker Desktop**](https://www.docker.com/products/docker-desktop/) (muss laufen).

### 1. Repository klonen & lokale Datenbank starten

```bash
git clone https://github.com/JR-45/liftlog.git
cd liftlog
bun install
bunx supabase start
```

> [!NOTE]
> Beim ersten Start lädt `supabase start` die Docker-Images herunter und spielt alle Migrationen in eine komplett isolierte lokale Postgres-Instanz ein.

### 2. Lokale Zugangsdaten erzeugen (`.env.local`)

```bash
bunx supabase status -o env | sed -n -E 's/^API_URL="?([^"]*)"?$/VITE_SUPABASE_URL=\1/p; s/^PUBLISHABLE_KEY="?([^"]*)"?$/VITE_SUPABASE_PUBLISHABLE_KEY=\1/p' > .env.local
```

### 3. App starten (Laptop & Handy im selben WLAN)

```bash
bun run dev --host
```

| Dienst | Adresse |
|---|---|
| **LiftLog App (Laptop)** | <http://localhost:5173> |
| **LiftLog App (Handy im WLAN)** | Netzwerk-IP aus der Vite-Ausgabe (Supabase-URL passt sich automatisch an) |
| **Supabase Studio** | <http://localhost:54323> |
| **Mailpit (lokale Auth-Mails)** | <http://localhost:54324> |

<details>
<summary><b>👤 Konto anlegen & Edge Functions lokal testen</b></summary>

<br />

- **Registrierung & E-Mail-Bestätigung:** Du kannst dich direkt in der App registrieren; lokale Bestätigungs- und Passwort-Mails landen in **Mailpit** (<http://localhost:54324>).
- **Schnelles Test-Konto:** Alternativ in **Supabase Studio** (<http://localhost:54323>) unter **Authentication → Users → Add user → Create new user** ein Konto anlegen.
- **Lebensmittelsuche & Foto-Scanner lokal aktivieren:**
  ```bash
  bunx supabase functions serve
  ```
  Für die Fotoanalyse zusätzlich `supabase/functions/.env` anhand von `supabase/functions/.env.example` anlegen.

</details>

---

## Befehle

| Befehl | Beschreibung |
|---|---|
| `bun run dev` | Vite-Entwicklungsserver starten (`--host` für Handy-Test im WLAN) |
| `bun run lint` | Code-Qualität mit **Oxlint** prüfen |
| `bun run test` | Alle Vitest-Unit-Tests in `src/domain/*.test.ts` ausführen |
| `bun run build` | TypeScript-Check (`tsc -b`) und Production-Build mit Vite |
| `bun run test:db` | Alle **pgTAP**-Datenbanktests ausführen (lokale Supabase muss laufen) |
| `bunx supabase start` / `stop` | Lokale Supabase starten oder stoppen |
| `bunx supabase db reset` | Lokale DB zurücksetzen und alle Migrationen frisch einspielen |
| `bunx supabase gen types typescript --local > src/lib/database.types.ts` | TypeScript-Datenbanktypen aus dem lokalen Schema neu erzeugen |

---

## Datenbank & Sicherheit

LiftLog setzt auf ein striktes **Defense-in-Depth**-Datenmodell direkt in Postgres:

- **Owner-Only RLS überall:** `anon` hat keine Tabellenrechte; jede Tabelle besitzt eine Owner-Policy auf `user_id` (Default `auth.uid()`). `supabase/tests/rls.test.sql` prüft in der CI automatisch, dass keine Tabelle ohne RLS existiert.
- **Zusammengesetzte Foreign Keys `(id, user_id)`:** Verhindern auf Datenbankebene, dass Zeilen auf Einträge fremder Konten verweisen können.
- **Lokale Gerätezeit statt UTC-Fallen:** Trainings- und Ernährungstage kommen konsequent als `YYYY-MM-DD` vom Gerät (`localDateString()`).
- **Keine Gesundheitsdaten im JWT:** Profil-, Körper- und Ernährungsdaten liegen niemals in `auth.users.user_metadata`, sondern ausschließlich in RLS-geschützten Tabellen.

<details>
<summary><b>🗺️ Datenbank-Diagramm anzeigen (docs/database.png)</b></summary>

<br />

<img src="docs/database.png" alt="LiftLog Datenbank-Schema" width="100%" />

Quell-Diagramme: [`docs/database.puml`](docs/database.puml) · [`docs/code-dependencies.puml`](docs/code-dependencies.puml)

</details>

<details>
<summary><b>🧬 Neue Migration anlegen & Secrets-Regeln</b></summary>

<br />

1. Neue Migration erstellen (bereits gemergte Migrationen **nie** nachträglich ändern):
   ```bash
   bunx supabase migration new kurzer_name
   ```
2. SQL schreiben, lokal testen und pgTAP-Tests unter `supabase/tests/` ergänzen:
   ```bash
   bunx supabase db reset
   bun run test:db
   ```
3. Typen neu generieren und mitcommitten (**CI schlägt fehl**, falls `src/lib/database.types.ts` abweicht):
   ```bash
   bunx supabase gen types typescript --local > src/lib/database.types.ts
   ```
4. Im Pull Request klar kennzeichnen, dass eine Migration enthalten ist.

> [!IMPORTANT]
> **Online-Migrationen:** Nur der Projekt-Owner spielt neue Migrationen vor dem Merge per `bunx supabase db push --remote` ein und setzt anschließend das Label `migration-online`, damit der Check „Migration online eingespielt“ grün wird.

> [!CAUTION]
> **Secrets niemals committen:** `.env.local` und `supabase/functions/.env` werden von Git ignoriert. In `VITE_`-Variablen darf ausschließlich der öffentliche `sb_publishable_`-Key stehen — der `sb_secret_`- bzw. `service_role`-Key gehört niemals in Client-Code, Vorlagen oder Chats.

</details>

---

## Dokumentation

| Dokument | Thema |
|---|---|
| [`docs/food-scanner.md`](docs/food-scanner.md) | Gemini-Foodscanner, Einwilligung, Edge Function & Datenmodell |
| [`docs/manual-food-search.md`](docs/manual-food-search.md) | Lebensmittelsuche (Open Food Facts) & Caching |
| [`docs/weekly-planning.md`](docs/weekly-planning.md) | Wochenvorlage vs. individuelle Wochenplanung |
| [`docs/profile-followers.md`](docs/profile-followers.md) | Soziale Profile, Follower-System & Planfreigabe |
| [`docs/account-privacy.md`](docs/account-privacy.md) | Privatsphäre-Modell, Folgeanfragen & Datenschutz |
| [`docs/bildquellen.md`](docs/bildquellen.md) | Nachweise für Onboarding- und App-Bilder |

---

## Mitarbeiten

`main` ist geschützt — Änderungen kommen ausschließlich über einen eigenen Branch und einen Pull Request mit grüner CI rein:

```bash
git switch main
git pull --rebase
git switch -c feature/kurzer-name
# Änderungen umsetzen, testen & mit englischem Conventional Commit committen
git push -u origin feature/kurzer-name
```

- **Sprache:** UI-Texte, Code- und SQL-Kommentare auf **Deutsch**; Commit-Messages als englische **Conventional Commits** (`feat(workout): …`, `fix(nutrition): …`, `docs: …`).
- **CI-Pipeline:** Jeder PR prüft automatisch **Oxlint**, **Vitest**, **TypeScript/Vite-Build**, **Schema-Typen**, **Migration-Check** und alle **pgTAP-Datenbanktests** gegen eine frische Test-Datenbank.
  - *Hinweis:* Scheitert einmalig der Schritt „Pakete installieren“ durch einen Download-Aussetzer, reicht **Re-run failed jobs**.
