# Wdrożenie na Vercel (portfolio)

## 1. Baza danych Neon (darmowo)

1. [neon.tech](https://neon.tech) → załóż konto → **Create project**
2. Skopiuj **connection string** (PostgreSQL), np.  
   `postgresql://user:pass@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require`

3. Lokalnie (jednorazowo — menu w chmurze):

```powershell
cd C:\Users\spiet\bella-notte
$env:DATABASE_URL="postgresql://..."   # wklej swój URL z Neon
npx prisma db push
npm run db:seed
```

## 2. GitHub

```powershell
cd C:\Users\spiet\bella-notte
git init
git add .
git commit -m "Bella Notte — strona restauracji"
```

Utwórz repo na github.com (np. `bella-notte`), potem:

```powershell
git remote add origin https://github.com/TWOJ_USER/bella-notte.git
git branch -M main
git push -u origin main
```

`.env` **nie** trafi do repo (jest w `.gitignore`). Zdjęcia w `public/images/` — **tak**, wrzuć do repo.

## 3. Vercel

1. [vercel.com](https://vercel.com) → Login with GitHub  
2. **Add New** → **Project** → import `bella-notte`  
3. **Environment Variables** (Production + Preview):

| Nazwa | Wartość |
|--------|---------|
| `DATABASE_URL` | connection string z Neon (ten sam co wyżej) |
| `NEXT_PUBLIC_APP_URL` | **Tylko** adres, np. `https://bellanotte.com.pl` — **bez** prefiksu `NEXT_PUBLIC_APP_URL=…` (nie wklejaj całej linii z pliku `.env`). Bez `https://` też źle. Pisownia: **`bell`**, nie `ball`. Po zmianie → Redeploy. |
| `P24_MOCK` | `true` |
| `ADMIN_PASSWORD` | Silne hasło do panelu `/admin` (tylko Production; nie commituj do repo) |
| `RESEND_API_KEY` | twój klucz Resend |
| `RESTAURANT_EMAIL` | `spietka7070@gmail.com` |
| `RESEND_FROM` | `Bella Notte <onboarding@resend.dev>` |

4. **Deploy**

## 4. Po pierwszym deployu

1. Skopiuj URL z Vercel, np. `https://bella-notte-abc.vercel.app`  
2. Vercel → Project → **Settings** → **Environment Variables**  
3. Ustaw `NEXT_PUBLIC_APP_URL` na ten URL → **Save**  
4. **Deployments** → ostatni deploy → **Redeploy**

## 5. Sprawdzenie

- Strona główna, menu, zdjęcia  
- Zamówienie testowe (`P24_MOCK=true`)  
- E-mail po zamówieniu (na darmowym Resend klient = ten sam Gmail co konto)

## Błąd „Application error” na Vercel

Najczęściej **brak `DATABASE_URL`** lub **pusta baza** (nie było `db push` + `seed` na Neon).

1. Vercel → Project → **Settings** → **Environment Variables** → dodaj `DATABASE_URL` (cały URL z Neon, z `?sslmode=require`)
2. Lokalnie:
   ```powershell
   $env:DATABASE_URL="postgresql://..."
   npx prisma db push
   npm run db:seed
   ```
3. Ustaw też: `RESEND_API_KEY`, `RESTAURANT_EMAIL`, `RESEND_FROM`, `P24_MOCK=true`, `NEXT_PUBLIC_APP_URL=https://twoj-projekt.vercel.app`
4. **Deployments** → **Redeploy**
5. Logi: Vercel → **Logs** / **Functions** — szukaj `Prisma` lub `DATABASE_URL`

## Panel zamówień (`/admin`)

1. Vercel → **Environment Variables** → `ADMIN_PASSWORD` = silne hasło (Production).
2. **Redeploy**.
3. Wejdź na `https://bellanotte.com.pl/admin` (z dowolnego urządzenia), zaloguj się hasłem.
4. Lista ostatnich 100 zamówień + szczegóły po kliknięciu.

Panel nie jest indeksowany w Google (`robots.txt` → `Disallow: /admin`).

W Neon używaj connection stringa z **pooled** (`-pooler` w hoście) — lepiej działa z Vercel.

## Uwagi portfolio

- W opisie projektu: *demo, fikcyjna restauracja, płatności mock*  
- Przed produkcją: zweryfikuj domenę w Resend, Neon + prawdziwe P24
