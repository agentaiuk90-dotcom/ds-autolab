# DS AutoLab — Autoelektronika, Tuning i Pomoc Drogowa (Biłgoraj)

Nowoczesna, w pełni statyczna strona typu One-Page dla warsztatu **DS AutoLab** (`ul. Cegielniana 72, 23-400 Biłgoraj`), zbudowana w oparciu o **React + Vite + Tailwind CSS + Framer Motion + Lucide React** i przygotowana pod darmowy hosting na **Cloudflare Pages** z automatycznym wdrażaniem z **GitHub**.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Build produkcyjny (generuje statyczny katalog `dist/`):

```bash
npm run build
npm run preview
```

## Edycja danych kontaktowych i godzin otwarcia

Wszystkie dane firmy (telefon, adres, linki do Google Maps i Facebooka, godziny otwarcia, ocena Google) znajdują się w jednym pliku konfiguracyjnym:
- `src/config/siteData.ts`

## Pliki logo do pobrania

W katalogu `public/` znajdują się gotowe wektorowe pliki logo:
- `public/favicon.svg`
- `public/ds-autolab-logo-transparent.svg`
- `public/ds-autolab-logo-dark.svg`

## Wypchnięcie na GitHub

1. Utwórz nowe puste repozytorium na GitHubie (np. `ds-autolab`).
2. Podłącz zdalne repozytorium i wypchnij branch `main`:

```bash
git remote add origin https://github.com/<TWOJA_NAZWA>/ds-autolab.git
git branch -M main
git push -u origin main
```

Przy każdym pushu na `main` workflow `.github/workflows/ci-build.yml` automatycznie zweryfikuje poprawność `npm ci && npm run build`.

## Wdrożenie na Cloudflare Pages (krok po kroku)

1. Zaloguj się do panelu [Cloudflare Dashboard](https://dash.cloudflare.com/) i przejdź do **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Wybierz repozytorium `ds-autolab` z GitHuba.
3. Wpisz poniższe ustawienia budowania:
   - **Project name:** `ds-autolab`
   - **Production branch:** `main`
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Kliknij **Save and Deploy**.

Pliki `public/_redirects`, `public/_headers` oraz `wrangler.toml` są już skonfigurowane i zostaną automatycznie uwzględnione przez Cloudflare Pages.
