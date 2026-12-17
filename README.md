# PinNote

**Notizen, die wissen, wo sie hingehören.**
PinNote ist eine Progressive Web App (PWA) für Notizen mit Ortsbezug. Jede Notiz speichert, wo sie entstanden ist. Dazu kommen Fotos (mit Texterkennung) und Spracheingabe.

Autor: Christian Juric · HTL Wien West, 2026

## Aufbau

```
pin-note/
├── client/   Vue 3 + Vite + Quasar, PWA mit vite-plugin-pwa (Workbox)
├── server/   Express-REST-Server, liefert API, Fotos und den gebauten Client aus
└── design/   Logo als editierbare SVG-Arbeitsdatei und als PNG (2048 px)
```

## Starten

Voraussetzung: Node.js 22 oder neuer.

```bash
# 1. Server
cd server
npm install
npm start            # http://localhost:3000

# 2. Client bauen (in einem zweiten Terminal)
cd client
npm install
npm run build        # schreibt den Build nach server/site
```

Danach läuft die komplette App unter **http://localhost:3000** (inkl. Service Worker).

Zum Entwickeln mit Hot Reload: `npm run dev` im Ordner `client` (Vite leitet `/api` und `/uploads` per Proxy an den Server weiter, der Server muss laufen).

## REST-API

| Methode | Pfad | Beschreibung |
|---|---|---|
| GET | `/api/notes` | alle Notizen, neueste zuerst |
| GET | `/api/notes/:id` | eine Notiz (404, wenn es sie nicht gibt) |
| GET | `/uploads/<datei>.jpg` | hochgeladene Fotos |

Die Daten liegen in `server/data/notes.json`. Beim ersten Start wird die Datei aus `notes.seed.json` angelegt. Mit `npm run reset-data` setzt man sie zurück. Testanfragen: `server/test/rest.http`.

## PWA

- **Manifest:** Name, Farben (`theme_color` #007AFF, `background_color` #FFFFFF), Icons in 64/192/512 px und als maskable Icon
- **Service Worker (Workbox, generateSW):**
  - Precache der App-Hülle (HTML, JS, CSS, Schriften, Icons)
  - `NetworkFirst` für `GET /api/notes`: offline wird die zuletzt geladene Liste angezeigt
  - `CacheFirst` für `/uploads/*`: bereits angesehene Fotos sind offline verfügbar
- **Update-Hinweis:** Wenn eine neue Version bereit ist, erscheint eine Leiste mit „Jetzt aktualisieren“ und „Später“ (`registerType: 'prompt'`).
- **Offline-Anzeige:** Im Header erscheint ein „Offline“-Chip, wenn keine Verbindung besteht.
- **Icons neu erzeugen:** `npm run icons` im Ordner `client`. Die Quellen sind `public/logo.svg` und `public/logo-maskable.svg`.

## Responsive Design

- **Hochformat (< 600 px):** Burger-Menü mit ausklappbarer Navigation, Notizen untereinander
- **Querformat / Tablet (≥ 600 px):** Navigation als Tabs direkt im Header, Notizen in 2 Spalten (ab 1024 px in 3 Spalten)

## Design

- **Farbschema:** angelehnt an die iOS-Systemfarben. Siehe `client/src/css/quasar.variables.scss`.
- **Schrift:** [Inter](https://rsms.me/inter/), SIL Open Font License 1.1, selbst gehostet über `@fontsource-variable/inter`
- **Icons:** Material Icons (Apache License 2.0)
