# Prompt Builder PWA

Lekka aplikacja PWA do tworzenia promptów i eksportu do plików JSON. Działa offline (cache-first).

## Szybki start (lokalnie)
1. Otwórz `index.html` w przeglądarce.
2. Aplikacja sama zarejestruje Service Workera (przy serwowaniu z HTTPS lub przez `http://localhost`).

> Uwaga: otwieranie `index.html` bez serwera http(s) może nie aktywować SW w niektórych przeglądarkach. Najprościej uruchomić mini-serwer:
>
> ```bash
> python -m http.server 8080
> ```

## Deploy na GitHub Pages
1. Utwórz repo (np. `prompt-builder-pwa`).
2. Skopiuj pliki z katalogu projektu do repo (w tym `manifest.webmanifest`, `service-worker.js`, katalog `icons/`).
3. Włącz **Settings → Pages → Deploy from branch** (gałąź `main`, folder `/root`). Poczekaj na publikację.
4. Odwiedź `https://<twoja_nazwa>.github.io/<repo>/`.
5. Zainstaluj jako PWA (przycisk „➕ Zainstaluj” lub ikona w pasku adresu).

### Ścieżki na GitHub Pages
Używamy **ścieżek względnych** (`./...`), więc aplikacja zadziała pod adresem `/<repo>/` bez dodatkowej konfiguracji SW/manifestu.

## Funkcje
- Formularz → podgląd JSON (live) → pobranie pliku.
- PWA: cache statycznych zasobów, strona `offline.html`.
- Minimalny, responsywny interfejs, brak zależności.

## Struktura
```
/index.html
/styles.css
/app.js
/service-worker.js
/manifest.webmanifest
/offline.html
/icons/
  ├─ icon-192.png
  └─ icon-512.png
```

## Licencja
MIT
