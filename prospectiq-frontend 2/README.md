# ProspectIQ Frontend

AI-Powered KYC Revenue Intelligence Platform

## Quick Start

### Prerequisites

You need **Node.js** installed on your Mac. If you don't have it:

**Option 1: Install via Homebrew (Recommended)**
```bash
# Install Homebrew first (if not already installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Then install Node.js
brew install node
```

**Option 2: Download directly**
Go to https://nodejs.org/ and download the LTS version for Mac.

### Installation

1. **Open Terminal** and navigate to the project folder:
```bash
cd /Users/shlokgoel/prospectiq-frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser** and go to:
```
http://localhost:5173
```

You should see the ProspectIQ dashboard!

---

## Features Included

### ✅ Screens
1. **Dashboard** - Today's meetings, priority accounts, alert feed
2. **Prospect Search** - Search and filter companies
3. **Company Intelligence Profile** - Full company analysis with 5 tabs
4. **Pre-Meeting Brief** - Auto-generated meeting prep
5. **Alert Feed** - All signals and notifications

### ✅ Components
- **Chat Widget** - Floating widget with 3 states (empty, loading, result)
- **Trigger Card** - 30-second company snapshot
- **Gap Cards** - Expandable KYC gap analysis
- **Signal Items** - Chronological event feed
- **Score Bars** - Visual scoring components
- **Product Cards** - Recommended solutions
- **Person Cards** - Attendee profiles

### ✅ Navigation
All screens are fully connected via React Router. Click "View Profile" buttons, navigation links, and the chat widget to move between screens.

### ✅ Mock Data
Comprehensive mock data for "Acme Financial Services" (NBFC) with:
- 3 KYC gaps (2 critical, 1 urgent)
- 5 signals (funding, hiring, compliance, news, product)
- Full MEDDPICC intelligence
- Pre-meeting brief with 3 attendees
- Email generator with 3 templates
- 3 additional stub companies

---

## Project Structure

```
prospectiq-frontend/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx          # Left navigation
│   │   │   ├── Header.jsx           # Top header with search
│   │   │   └── ChatWidget.jsx       # Floating chat widget
│   │   ├── common/
│   │   │   ├── TriggerCard.jsx      # Company snapshot card
│   │   │   ├── GapCard.jsx          # Expandable gap card
│   │   │   ├── SignalItem.jsx       # Signal/event card
│   │   │   ├── ScoreBar.jsx         # Progress bar component
│   │   │   ├── BadgePill.jsx        # Badge/chip component
│   │   │   ├── PersonCard.jsx       # Attendee/contact card
│   │   │   └── ProductCard.jsx      # Product recommendation card
│   │   └── screens/
│   │       ├── Dashboard.jsx        # Main dashboard
│   │       ├── ProspectSearch.jsx   # Search & filter
│   │       ├── CompanyProfile.jsx   # Full company intelligence
│   │       ├── PreMeetingBrief.jsx  # Meeting prep screen
│   │       └── AlertFeed.jsx        # Alerts & signals feed
│   ├── data/
│   │   └── mockData.js              # All mock data
│   ├── App.jsx                      # Main app with routing
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Design Tokens

All colors and styles are from the ProspectIQ design system:

**Colors:**
- Primary Blue: `#185FA5`
- Dark Blue: `#0C447C`
- Light Blue: `#E6F1FB`
- Success Green: `#639922`
- Warning Amber: `#EF9F27`
- Danger Red: `#E24B4A`

**Typography:**
- Font: Inter (Google Fonts)
- Loaded from Google Fonts CDN

**Border Radius:**
- Cards: 8px
- Panels: 12px

---

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

---

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool (super fast!)
- **Tailwind CSS** - Utility-first CSS
- **React Router** - Client-side routing
- **No backend** - 100% frontend, static mock data

---

## Next Steps

### To integrate with real backend:

1. Replace mock data imports with API calls
2. Create an `api/` folder with API client
3. Add loading states and error handling
4. Use React Query or SWR for data fetching

### To deploy:

**Vercel (Easiest):**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Upload the `dist` folder to Netlify
```

---

## Troubleshooting

**Issue: `npm: command not found`**
- Install Node.js first (see Prerequisites above)

**Issue: Port 5173 already in use**
- Kill the process: `lsof -ti:5173 | xargs kill -9`
- Or use a different port: `npm run dev -- --port 3000`

**Issue: Styles not loading**
- Make sure Tailwind is installed: `npm install`
- Clear cache: `rm -rf node_modules .vite && npm install`

---

## Demo

**Company Profile:** `/company/acme-financial`
**Pre-Meeting Brief:** `/meeting/acme-financial`
**Alerts Feed:** `/alerts`

All screens are pre-populated with rich mock data for demo purposes.

---

## License

Proprietary - ProspectIQ Hackathon Build

---

## Support

For issues or questions, contact the development team.

**Built with ❤️ for the ProspectIQ Hackathon**
