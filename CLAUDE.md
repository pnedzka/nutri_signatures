# CLAUDE.md: kontekst projektu

Repo `pnedzka/nutri_signatures`. Opis funkcji i wdrożenia jest w `README.md`; zasady wspólne dla aplikacji Nutri Partners są w `CLAUDE.md` repo `pnedzka/nutri_hub` (Intranet).

Właściciel: Paweł Nędzka. Rozmawiamy po polsku.

**Nazewnictwo (1.12.2026):** `nutri_hub` (https://nutripartners.vercel.app) to **Intranet** (dawniej „centrum aplikacji”); aplikacja na Firebase to **stary intranet**. Link powrotny w belce i stopce to „Intranet”. Nazwy techniczne (`HUB_URL`, `VITE_HUB_URL`) zostają.

## Środowiska: dev i produkcja (od 18.10.2026)

Wspólne zasady, zmienne, procedura wydań i pułapki są w `CLAUDE.md` repo `pnedzka/nutri_hub` (sekcja „Środowiska”). Skrót dla tej aplikacji:

| | Produkcja | Dev |
| --- | --- | --- |
| Gałąź | `main` | `develop` i gałęzie PR-ów |
| Adres | https://nutri-signatures.vercel.app | https://nutri-signatures-git-develop-nutri-partners.vercel.app (tylko po zalogowaniu do Vercela) |
| Supabase | `nutri-documentation` (`edzjkumjutffodfpasmf`) | `nutri-dev` (`xmcwvpgtaxlpswxghuqq`), konto testowe `p.nedzka@nutripartners.co` |
| Zmienne w Vercelu | Production | Preview: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY` (baza dev), `VITE_HUB_URL` (Intranetu dev) |

- Zapisane stopki: tabela `email_signatures` w Supabase (schemat w `db/schema.sql` repo `nutri_documentation`, RLS: admin albo `signatures` w `profiles.apps`), czytana i zapisywana w przeglądarce sesją użytkownika. W dev to baza `nutri-dev`.
- Stary magazyn Vercel Blob (`BLOB_READ_WRITE_TOKEN`, `TEAM_PASSWORD`) nie jest już używany: lista przeniesiona do tabeli 21.10.2026.
- Wydanie tylko po „wdrażaj”: PR `develop` → `main` scalany merge commitem, potem sprawdzić wdrożenie produkcyjne.

## Dane z profilu (od 21.10.2026)

- Formularz wypełnia się z „My profile” Intranetu (`src/lib/profile.ts`, kolumny `profiles` i tabela `offices` z `db/schema.sql` repo `nutri_hub`). Bez tych kolumn w bazie (np. przed wydaniem schematu) zapytanie się nie udaje i formularz po prostu zostaje pusty. Wydawać po schemacie Intranetu.

- Zdjęcie (od 16.12.2026): publiczna kopia zdjęcia z profilu w buckecie `signature-photos` (`src/lib/signaturePhoto.ts`; bucket i polityki w `db/schema.sql` repo `nutri_hub`, migracja `hub_signature_photos`). Sekcja „Pracownik” z listą w kodzie usunięta 16.12.2026 (decyzja właściciela).

## Weryfikacja dwuetapowa (od 13.12.2026)

- Admin albo osoba z aplikacją uwierzytelniającą korzysta z generatora tylko z sesją `aal2` albo otwartą jednorazowym linkiem z Intranetu (`amr` `otp`); po samym haśle z zapasowego formularza widzi komunikat i przycisk do Intranetu (`src/lib/session.ts`, ten sam plik co w neutralizatorze i whoisowner). Listę stopek chroni też baza: `private.can_use_app()` sprawdza `private.session_ok()` (`db/schema.sql` neutralizatora).

## Monitorowanie (od 20.10.2026)

- Sentry: `SENTRY_DSN` + `VITE_SENTRY_DSN` w Production i Preview; na serwerze `logError` zamiast `console.error`, handlery API opakowane w `monitored` (`api/_lib/monitoring.ts`). Całość opisuje README Intranetu, „Monitorowanie i błędy”.

## Górna belka i stopka (od 12.11.2026)

- `src/components/AppHeader.tsx` i `src/components/Footer.tsx` to identyczne kopie plików z `nutri_hub` (wspólne dla wszystkich aplikacji). Zmieniać je w `nutri_hub` i kopiować tutaj bez zmian; to, co dotyczy tej aplikacji, idzie w propsach (w `src/App.tsx`). Przycisk „Wyczyść formularz” jest przy tytule strony, nie w belce. Na ekranach logowania stopka jest bez linków. Wersja w stopce w stylu Apple, „Version 26.1” (build tylko w podpowiedzi): numer z roku i `package.json` (podnosić przy każdym wydaniu, zasady w `CLAUDE.md` Intranetu, „Procedura”) i skrót commita.

## Praca z repo

- `npm test` (vitest: układ stopki, odznaki w jednym wierszu, escapowanie, zdjęcie), `npm run lint`, `npm run build`. Wszystko musi przejść przed pushem.
- PR-y idą do `develop` (squash). Na produkcję tylko na polecenie właściciela, zob. „Środowiska” wyżej.
- **Code review automatyczne** (od 20.10.2026): `.github/workflows/claude-code-review.yml` (GitHub Actions, `anthropics/claude-code-action`, plugin `code-review`) komentuje PR raz, gdy powstaje jako gotowy albo przestaje być szkicem (Ready for review), bez ponownego review po kolejnych pushach (ponowne review: oznaczyć PR jako szkic i znów Ready for review); model Claude Sonnet 5.5 (jak w Intranecie, od 14.12.2026); nie blokuje scalania. PR-y wydań (`develop` → `main`) i synchronizacji (`main` → `develop`) pomija. Potrzebuje sekretu repo `ANTHROPIC_API_KEY` (GitHub → Settings → Secrets and variables → Actions, wpisuje właściciel; wymieniony 14.12.2026, bo stary był nieważny: review kończyło się po 0,1 s) i aplikacji Claude na GitHubie. Plugin potrzebuje w `--allowedTools` poleceń `gh pr view/diff/comment` (bez nich kończy się bez komentarza). Akcja działa tylko wtedy, gdy plik workflow jest identyczny na `main` (domyślna gałąź), więc jego zmiany wprowadza się na `main`. Przed scaleniem PR-a poczekać na komentarz `claude[bot]`.
- Sandbox Claude Code nie łączy się z supabase.co ani *.vercel.app. Używaj narzędzi MCP: Supabase, Vercel.
