# VentureOS — AI Business Platform

Jouw persoonlijk AI-gestuurd business dashboard. Bouw, beheer en groei digitale businesses. 100% van de winst gaat naar jouw ING rekening.

---

## 🚀 In 5 minuten live op Vercel

### Stap 1 — Gratis accounts aanmaken

1. **GitHub** — [github.com](https://github.com) → maak gratis account
2. **Vercel** — [vercel.com](https://vercel.com) → "Continue with GitHub"
3. **Anthropic API key** — [console.anthropic.com](https://console.anthropic.com) → "API Keys" → "Create Key"
   - Kopieer de key (begint met `sk-ant-...`)
   - Storeer hem veilig — je ziet hem maar één keer

---

### Stap 2 — Code op GitHub zetten

**Optie A: via GitHub website (makkelijkst)**

1. Ga naar [github.com/new](https://github.com/new)
2. Naam: `ventureos` → klik **Create repository**
3. Klik **uploading an existing file**
4. Sleep alle bestanden uit de `ventureos/` map naar het upload venster
5. Klik **Commit changes**

**Optie B: via terminal**
```bash
cd ventureos
git init
git add .
git commit -m "VentureOS launch"
git remote add origin https://github.com/JOUWUSERNAME/ventureos.git
git push -u origin main
```

---

### Stap 3 — Deployen op Vercel

1. Ga naar [vercel.com/new](https://vercel.com/new)
2. Klik **Import** naast je `ventureos` repository
3. Klik **Deploy** (Vercel detecteert Next.js automatisch)
4. Wacht ~2 minuten → je krijgt een URL zoals `ventureos-xxx.vercel.app`

---

### Stap 4 — API key instellen

1. Ga naar je project op Vercel → **Settings** → **Environment Variables**
2. Voeg toe:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-JOUW_KEY_HIER`
3. Klik **Save**
4. Ga naar **Deployments** → klik **Redeploy**

✅ **Klaar! Je dashboard is nu live.**

---

## 💻 Lokaal draaien (optioneel)

```bash
cd ventureos
npm install
# Maak .env.local aan:
echo "ANTHROPIC_API_KEY=sk-ant-JOUW_KEY" > .env.local
npm run dev
# Open http://localhost:3000
```

---

## 📁 Projectstructuur

```
ventureos/
├── app/
│   ├── api/chat/route.ts   ← Claude AI backend
│   ├── globals.css         ← Stijlen
│   ├── layout.tsx          ← HTML wrapper
│   └── page.tsx            ← Hoofdpagina (dashboard)
├── components/
│   ├── ChatPanel.tsx       ← AI chat rechtsboven
│   ├── Sidebar.tsx         ← Navigatie
│   ├── pages.tsx           ← Alle 7 dashboard pagina's
│   └── ui.tsx              ← Herbruikbare componenten
├── lib/
│   └── data.ts             ← Bedrijfsdata & types
├── .env.local              ← API keys (NIET uploaden naar GitHub)
├── .gitignore              ← Zorgt dat .env.local veilig blijft
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## 🔧 Aanpassen

**Eigen bedrijven toevoegen** → `lib/data.ts` → `BUSINESSES` array

**Nieuwe pagina toevoegen:**
1. Voeg component toe in `components/pages.tsx`
2. Voeg route toe in `lib/data.ts` → `PAGES` array
3. Voeg `case` toe in `app/page.tsx` → `renderPage()`

**AI instructies aanpassen** → `app/api/chat/route.ts` → `SYSTEM` variabele

---

## 💳 Geld ontvangen

Het dashboard berekent jouw 100% winstaandeel en toont instructies.
Uitbetaling verloopt via de platforms zelf:

| Platform | Uitbetaling | Hoe instellen |
|----------|-------------|---------------|
| Gumroad  | Wekelijks (vrijdag) | Settings → Payouts → IBAN invoeren |
| Printful | Maandelijks (15e) | Billing → Payouts → Bankrekening |
| Substack | Maandelijks | Settings → Payments → Bank account |

---

## 🛡️ Veiligheid

- `ANTHROPIC_API_KEY` staat alleen in Vercel omgevingsvariabelen
- `.env.local` staat in `.gitignore` en wordt nooit geüpload
- Bankgegevens die je invoert worden alleen lokaal opgeslagen (in je browser)
- Geen enkele betaling wordt automatisch uitgevoerd — altijd handmatig

---

## 📈 Gratis upgraden

| Feature | Hoe |
|---------|-----|
| Eigen domein | Vercel → Domains → voeg toe (€10/jaar bij Namecheap) |
| Echte database | Vercel Postgres toevoegen (gratis tier) |
| Gebruikers login | Next-Auth toevoegen |
| Meer bedrijven | `lib/data.ts` uitbreiden |

---

**Gemaakt met Next.js 14 · Anthropic Claude · Vercel**
