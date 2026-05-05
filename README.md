# 🎾 Bořkova síla — Návod pro spuštění

Aplikace personalizovaného výživového poradce pro Bořka.

## 🚀 Spuštění na Vercel (5 minut)

### Krok 1: Stáhněte si tuto složku

Stáhněte celou složku `borkova-sila` do počítače.

### Krok 2: Vytvořte si Vercel účet

1. Jděte na [vercel.com](https://vercel.com/signup)
2. **"Sign up with Google"** (pokud máte gmail)
3. Hotovo, máte účet

### Krok 3: Nahrajte aplikaci

1. Po přihlášení klikněte **"Add New..."** → **"Project"**
2. Vyberte **"Browse all templates"** dole
3. Klikněte na **"Deploy"** vedle libovolného templatu — to nás dostane na obrazovku, kde můžeme nahrát vlastní složku

**ALE LEPŠÍ ZPŮSOB — přes Vercel CLI nebo drag & drop:**

#### Varianta A: Drag & Drop (nejjednodušší)

1. Otevřete [vercel.com/new](https://vercel.com/new)
2. Klikněte **"Browse"** → vyberte složku `borkova-sila` (nebo přetáhněte do okna)
3. Vyplňte:
   - **Project Name:** `borkova-sila` (nebo cokoliv chcete)
   - **Framework:** Vite (mělo by se rozpoznat automaticky)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Klikněte **"Deploy"**
5. Počkejte 1-2 minuty, pak dostanete URL: `https://borkova-sila-xxxxx.vercel.app`

#### Varianta B: GitHub (pro budoucí aktualizace)

1. Vytvořte repozitář na GitHub.com
2. Nahrajte soubory ze složky `borkova-sila`
3. Na vercel.com klikněte "Add New" → "Project"
4. "Import Git Repository" → vyberte svůj repo
5. Deploy

## 📱 Instalace na Bořkův telefon

### iPhone (Safari)

1. Otevři URL aplikace v **Safari** (ne Chrome!)
2. Klikni dole na ikonu **Sdílet** (čtverec se šipkou nahoru)
3. Sjeď dolů → **"Přidat na plochu"**
4. Pojmenuj **"Bořkova síla"** → **Přidat**
5. Hotovo! Ikonka **B** je na ploše jako pravá app

### Android (Chrome)

1. Otevři URL aplikace v **Chrome**
2. Klikni na **3 tečky** vpravo nahoře
3. Vyber **"Přidat na plochu"** nebo **"Nainstalovat aplikaci"**
4. Potvrdit
5. Hotovo! Ikona je na ploše

### 🔔 Notifikace

Po prvním otevření aplikace v záložce **Připomenutí** klikni **"Povolit notifikace"**.

Důležité:
- ✅ **Android:** Notifikace fungují i když je app zavřená (po instalaci na plochu)
- ⚠️ **iPhone:** Notifikace fungují jen když má app otevřenou (omezení iOS)

## 🔧 Lokální spuštění (volitelné, pro vývoj)

Pokud chcete aplikaci spustit lokálně před nahráním:

```bash
npm install
npm run dev
```

Otevře se na `http://localhost:3000`.

## 📂 Struktura projektu

```
borkova-sila/
├── public/
│   ├── icon.svg
│   ├── icon-192.png
│   └── icon-512.png
├── src/
│   ├── App.jsx          ← hlavní aplikace
│   ├── main.jsx         ← entry point
│   └── index.css        ← Tailwind styly
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎯 Aktualizace aplikace

Pokud chcete změnit kód a nasadit znovu:

1. Upravte soubory ve složce `src/`
2. Buď přetáhněte složku znovu na Vercel (vytvoří novou verzi)
3. Nebo pokud máte přes GitHub: `git push` → Vercel deploy automaticky

## ❓ Troubleshooting

**Problém:** Notifikace nefungují
- Zkontroluj, že máš aplikaci instalovanou jako PWA (přes "Přidat na plochu")
- Povol notifikace v záložce "Připomenutí"

**Problém:** Data se ztratila
- localStorage je vázaný na konkrétní prohlížeč. Pokud Bořek smaže data prohlížeče, ztratí body. Při PWA instalaci je to stabilnější.

**Problém:** ICS upload nefunguje
- Zkontroluj, že soubor končí `.ics`
- Zkus stáhnout export znovu z Google Calendar

---

Hodně štěstí Bořkovi v cestě k Alcaraz Levelu! 🎾💪
