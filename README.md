# SIRAJ (سِرَاج)

**Knowledge. Faith. Reflection.**

[![Live Website](https://img.shields.io/badge/Live-siraj--pied.vercel.app-0b6b53?style=for-the-badge)](https://siraj-pied.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

SIRAJ is a multilingual Islamic knowledge platform for discovering the Quran, learning about prayer, exploring the 99 Names of Allah, and following Islamic study resources in **English, Arabic, and Bengali**.

**Live application:** https://siraj-pied.vercel.app/

The project is in active early development. Features are intentionally clearly separated between implemented tools and content that is still being reviewed or prepared.

---

## Table of Contents

- [Live Demo](#live-demo)
- [Highlights](#highlights)
- [Available Features](#available-features)
- [Content and Source Status](#content-and-source-status)
- [Internationalization](#internationalization)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Data and Editorial Policy](#data-and-editorial-policy)
- [Contributing](#contributing)
- [Reporting Issues](#reporting-issues)
- [License](#license)

---

## Live Demo

Open the deployed application:

**https://siraj-pied.vercel.app/**

The root route automatically redirects to the English experience at `/en`.

---

## Highlights

- Three complete interface languages: English, Arabic, and Bengali
- Right-to-left layout support for Arabic
- Fast, statically generated Next.js pages
- Accessible navigation and semantic HTML
- Warm heritage-inspired visual system with light and dark themes
- Offline-friendly Quran data, with no Quran translation API dependency
- Browser-local reading bookmarks and location preferences
- Responsive layouts for mobile, tablet, and desktop

---

## Available Features

### Quran

- Browse all **114 Surahs**
- Search by Surah number, English name, or Arabic name
- Read Surahs and Ayahs by chapter
- Navigate between the previous and next Surah
- Jump directly to an Ayah
- Adjust Arabic text size
- Bookmark individual Ayahs
- Mark a position as the last stopping point
- Share or copy an Ayah and its reference
- Reading preferences and bookmarks remain on the user's device

### Prayer

- Prayer time calculations for multiple cities
- Browser geolocation support
- Calculation-method selection
- Hanafi and Shafi Asr method selection
- Countdown to the next prayer
- Qibla direction in degrees clockwise from true north
- Optional monthly Suhoor and Iftar table
- Saved prayer settings using browser storage

### Islamic Calendar

- Current Hijri date using the Islamic Umm al-Qura calendar
- Current Gregorian date
- Upcoming Ramadan, Eid al-Fitr, and Eid al-Adha dates
- Dhaka timezone support

### 99 Names of Allah

- Arabic names
- Transliteration
- English and Bengali translations
- Concise scholarly caveats about the narration and translation source

### Learning and Study Modules

- Duas with Quran references
- Academy topics
- Seerah timeline
- Quran verses organized by study topic
- Hadith collection links

### Additional Interface

- Theme toggle
- Multilingual header and footer
- Surah search
- Daily rotating Quran reflection
- Journey panel for saved reading positions
- Open Graph metadata, sitemap, robots configuration, and canonical language alternates

---

## Content and Source Status

| Area | Status |
|---|---|
| Quran Arabic text | Available offline in the project |
| Surah browsing and search | Implemented |
| Ayah bookmarks and reading position | Implemented with local storage |
| Prayer times and Qibla | Implemented with the `adhan` package |
| Islamic calendar | Implemented |
| 99 Names of Allah | Implemented with source caveats |
| Hadith collections | Linked to external Sunnah.com collections |
| Duas and Academy | Quran-reference study content in place |
| Seerah | Short timeline in place |
| Quran translations | Not yet included |
| Hadith text | Not yet hosted locally |
| Audio recitation | Not yet built |
| User accounts | Not yet built |
| Search across all content | Currently limited to Surah search |
| Scholar-reviewed commentary | Not yet complete |

---

## Internationalization

SIRAJ supports these locale prefixes:

- `/en` — English
- `/ar` — العربية
- `/bn` — বাংলা

Arabic is rendered with right-to-left document direction. English and Bengali use left-to-right layouts.

The locale dictionaries are stored in:

```text
src/i18n/
├── en.json
├── ar.json
└── bn.json
```

Locale-specific links and route layouts are handled through the Next.js dynamic locale route under `src/app/[locale]`.

---

## Technology Stack

- **Framework:** Next.js 16
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Prayer Calculations:** `adhan`
- **Icons:** Lucide React
- **Fonts:**
  - Inter
  - Amiri
  - Noto Sans Bengali
- **Deployment:** Vercel
- **Linting:** ESLint

---

## Project Structure

```text
siraj/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── [module]/           # Dynamic study and information modules
│   │   │   ├── islamic-calendar/   # Hijri and upcoming Islamic dates
│   │   │   ├── prayer/             # Full prayer and Qibla page
│   │   │   ├── quran/              # Surah index and individual Surahs
│   │   │   ├── search/             # Surah search
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/                 # Header and footer
│   │   ├── ui/                     # Shared UI components
│   │   ├── Content.tsx             # Module-specific content
│   │   ├── Names.tsx               # 99 Names of Allah
│   │   ├── PrayerTimes.tsx         # Prayer calculation interface
│   │   ├── ReadingTools.tsx        # Ayah navigation and font controls
│   │   ├── Saved.tsx               # Bookmarks and reading position
│   │   └── SurahList.tsx           # Surah index and filtering
│   ├── config/
│   │   └── site.ts                 # Locales, modules, and site URL
│   ├── data/
│   │   ├── quran.json              # Offline Quran Arabic data
│   │   └── names-bn.ts             # Bengali 99 Names translations
│   └── i18n/                       # English, Arabic, and Bengali dictionaries
├── .env.example
├── package.json
├── next.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### 1. Clone the repository

```bash
git clone https://github.com/mdfokrulakon/siraj.git
cd siraj
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the local environment file

```bash
cp .env.example .env.local
```

Update `NEXT_PUBLIC_SITE_URL` if needed.

### 4. Start the development server

```bash
npm run dev
```

Open:

- http://localhost:3000
- http://localhost:3000/en
- http://localhost:3000/ar
- http://localhost:3000/bn

The root route redirects to `/en`.

---

## Environment Variables

Create `.env.local` using `.env.example`.

| Variable | Required | Description |
|---|---:|---|
| `NEXT_PUBLIC_SITE_URL` | Yes for production metadata | Public canonical site URL, for example `https://siraj-pied.vercel.app` |

For local development:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

No private API keys are currently required.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Lint files under `src` |

Before submitting a change, run:

```bash
npm run lint
npm run build
```

---

## Deployment

SIRAJ can be deployed directly to Vercel:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to the public deployment URL.
4. Use the standard Next.js build settings.
5. Deploy the `main` branch.

Example production value:

```dotenv
NEXT_PUBLIC_SITE_URL=https://siraj-pied.vercel.app
```

---

## Roadmap

Planned work includes:

- [ ] Verified English, Arabic, and Bengali Quran translations
- [ ] Authentic Hadith collections with citations
- [ ] Complete Duas and Azkar library
- [ ] Scholar-reviewed explanatory content
- [ ] Structured Arabic and Islamic studies courses
- [ ] Seerah articles and reference timeline
- [ ] Full-site search
- [ ] Optional accounts and cloud-synced bookmarks
- [ ] Quran audio recitation
- [ ] Personal learning progress
- [ ] Privacy, terms, editorial, and contact pages
- [ ] Additional RTL and accessibility testing
- [ ] Native review of Arabic and Bengali religious text

---

## Data and Editorial Policy

Religious content should be linked to verifiable sources and reviewed by qualified scholars wherever possible.

SIRAJ does **not** issue automated fatwas.

The Arabic Quran text is described by the project as sourced from the Quran Encyclopedia (`quranenc.com`) through `quran-json` 3.1.2. The project data should be verified against the source terms and independently reviewed before launch.

The 99 Names section also includes source-level caveats. It explains that the project uses the Tirmidhi 3507 narration and that many scholars have discussed the strength of that name enumeration. The list is not presented as complete scholarly commentary or a per-name worship prescription.

The project should undergo native-language and scholarly review before presenting sensitive Islamic content as authoritative.

---

## Contributing

Contributions are welcome, especially for:

- Quran and translation verification
- Arabic and Bengali language review
- Accessibility improvements
- Responsive design fixes
- Prayer calculation edge cases
- Content sourcing and editorial review
- Testing and documentation

Before contributing:

1. Create a focused branch.
2. Make a small, reviewable change.
3. Run `npm run lint`.
4. Run `npm run build`.
5. Open a pull request with screenshots or reproduction steps when relevant.

Please do not submit unverified religious claims or fabricated citations.

---

## Reporting Issues

Report bugs, technical problems, or content concerns through the repository issue tracker:

https://github.com/mdfokrulakon/siraj/issues

When reporting an issue, include:

- Page URL
- Language locale
- Browser and device
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots, when useful

---

## License

A license has not currently been declared in this repository.

Until a license is added, repository contents should not be assumed to permit reuse, redistribution, or modification beyond GitHub's applicable platform terms.
