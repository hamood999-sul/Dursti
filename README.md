# Dursti — Wasser, einfach geliefert. (Web MVP)

Ein vollständiges **Starter-Projekt (Next.js + Prisma + SQLite)** für Web + API mit:
- Produktliste und Warenkorb
- Login per **Telefonnummer/OTP** (Entwicklungsmodus zeigt den Code)
- Bestellungen mit **Barzahlung bei Lieferung (COD)** oder **Online-Zahlung (Stripe Checkout, optional)**
- **Abonnements** (wöchentlich/monatlich) mit Cron-Endpoint zur automatischen Auftragserstellung
- **Admin**-Ansicht zur Auftragsverwaltung

> Dieses MVP ist leichtgewichtig und produktionsbereit erweiterbar (Postgres, echtes SMS-Gateway, Stripe Subscriptions, Mehrstädte‑Lieferung, Mobile App via React Native/Flutter).

## Schnellstart

1. **Abhängigkeiten installieren**
```bash
npm install
```

2. **.env anlegen**
Kopieren Sie `.env.example` nach `.env` und füllen Sie Werte aus (mindestens `JWT_SECRET`, optional Stripe).
```bash
cp .env.example .env
```

3. **Datenbank vorbereiten & Seed**
```bash
npx prisma migrate dev --name init
npm run seed
```

4. **Entwicklungsserver starten**
```bash
npm run dev
```

5. **Login testen**
- Gehen Sie auf `/login`, geben Sie eine Telefonnummer ein (z. B. `+49123456789`), der **OTP-Code** wird im Entwicklungsmodus im UI als DEV-Hinweis angezeigt.
- Nach Verifizierung wird ein Cookie `dursti_token` gesetzt.

6. **Produkte & Warenkorb**
- Startseite `/` — Produkte ansehen, „In den Warenkorb“ klicken.
- Warenkorb `/cart` — Adresse & Stadt eingeben, **Zahlungsart wählen** (COD/ONLINE).
  - Bei `ONLINE` und konfiguriertem Stripe werden Sie zu **Stripe Checkout** umgeleitet.

7. **Admin**
- `/admin` — Geben Sie das Passwort aus `ADMIN_PASSWORD` im Header-Feld ein, Bestellungen laden & Status ändern.

8. **Abonnements**
- `/subscriptions` — Produkt, Menge, Frequenz, Adresse, Stadt, Zahlungsart wählen.
- Richten Sie einen **Cron-Aufruf** (z. B. via cron-job.org) auf `GET /api/cron/fulfill-subscriptions` ein (täglich).
  - Endpoint erzeugt Bestellungen für fällige Abos und verschiebt das `nextDelivery`-Datum nach vorn.

## Stripe (optional, für Online-Zahlung)
In `.env` setzen:
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```
> Dieses MVP nutzt **Stripe Checkout** (Einmalzahlung). Für **wiederkehrende Zahlungen** (Subscriptions) können Sie später Stripe Customer + Subscription API einbinden.

## SMS/OTP
Der Code wird aktuell **nicht gesendet**. In Produktion integrieren Sie Twilio/MessageBird/Firebase:
- Ersetzen Sie in `app/api/auth/start/route.js` den TODO-Block mit dem Versand des Codes per SMS.
- Die Codes werden in der Tabelle `OtpCode` abgelegt und laufen nach 5 Minuten ab.

## Architektur
- **Next.js App Router** (Web + API in einem Projekt)
- **Prisma + SQLite** (`prisma/schema.prisma`)
- **JWT-Cookie** zur Sitzung (30 Tage)

## Nächste Schritte (empfohlen)
- Produktsuche & Kategorien/Filter erweitern
- Liefergebietslogik (nur bestimmte Postleitzahlen/Stadt)
- Fahrer-/Dispatcher-Ansicht (Mobile-first)
- Webhooks von Stripe für Payment-Status (`/api/stripe/webhook`)
- Internationalisierung (DE/AR)
- PWA (Add-to-Home-Screen)
- Mobile App (React Native/Flutter) — API bleibt gleich

Viel Erfolg! 🚚💧
