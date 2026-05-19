# Trattoria Bella Notte

Strona wizytówkowa włoskiej restauracji w Mińsku Mazowieckim z zamówieniami online i płatnością Przelewy24.

## Uruchomienie lokalne

```bash
cd bella-notte
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Otwórz [http://localhost:3000](http://localhost:3000).

## Zmienne środowiskowe

Skopiuj `.env.example` do `.env`:

| Zmienna | Opis |
|---------|------|
| `DATABASE_URL` | SQLite lokalnie (`file:./dev.db`) lub PostgreSQL na produkcji |
| `NEXT_PUBLIC_APP_URL` | Publiczny URL aplikacji (webhooki P24) |
| `P24_MOCK` | `true` — symulacja płatności bez konta P24 |
| `P24_MERCHANT_ID`, `P24_POS_ID`, `P24_CRC`, `P24_API_KEY` | Dane z panelu Przelewy24 |
| `P24_SANDBOX` | `true` na testach |
| `RESTAURANT_EMAIL` | Skrzynka restauracji (powiadomienia o zamówieniach) |
| `RESEND_API_KEY` | Klucz API z [resend.com](https://resend.com) |
| `RESEND_FROM` | Nadawca, np. `Bella Notte <onboarding@resend.dev>` |

## E-mail (Resend)

Po opłaceniu zamówienia wysyłane są **dwa maile**: do restauracji i potwierdzenie do klienta.

### Konfiguracja (ok. 5 min)

1. Załóż darmowe konto na [resend.com](https://resend.com).
2. **API Keys** → Create → skopiuj klucz do `.env` jako `RESEND_API_KEY`.
3. Ustaw `RESTAURANT_EMAIL` na **swój e-mail** (ten sam, którym rejestrowałeś Resend — na darmowym planie tylko na niego możesz wysyłać z `onboarding@resend.dev`).
4. W `.env`:
   ```env
   RESEND_API_KEY=re_...
   RESTAURANT_EMAIL=twoj@email.pl
   RESEND_FROM=Bella Notte <onboarding@resend.dev>
   ```
5. Zrestartuj `npm run dev`.

**Limit darmowego planu:** z nadawcą `onboarding@resend.dev` maile często dochodzą **tylko na adres konta Resend** (np. `spietka7070@gmail.com`). Inny e-mail klienta w checkout może nie dostać potwierdzenia — wtedy kopia trafia do `RESTAURANT_EMAIL`. Na produkcji: zweryfikuj własną domenę w Resend.

### Test bez zamówienia

```powershell
curl -X POST http://localhost:3000/api/email/test -H "Content-Type: application/json" -d "{\"to\":\"twoj@email.pl\"}"
```

Albo w przeglądarce (rozszerzenie REST) — `POST /api/email/test`.  
Status konfiguracji: `GET /api/email/test`.

### Test pełnej ścieżki

Menu → koszyk → zamówienie → Zapłać (z `P24_MOCK=true`) → po przekierowaniu powinny przyjść 2 e-maile.

## Treści

Wszystkie teksty marki: [`lib/content.ts`](lib/content.ts).  
Konfiguracja dostawy: [`lib/config.ts`](lib/config.ts).

## Wdrożenie (Vercel)

Szczegółowa instrukcja krok po kroku: **[DEPLOY.md](./DEPLOY.md)**

Skrót: Neon (PostgreSQL) → GitHub → Vercel → zmienne env → `db push` + `db:seed` na Neon → redeploy z `NEXT_PUBLIC_APP_URL`.

## Skrypty

- `npm run dev` — serwer deweloperski
- `npm run build` — build produkcyjny
- `npm run db:seed` — uzupełnienie menu w bazie
