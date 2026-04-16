# ProspectIQ - Setup Instructions

## What You Have

I've created a complete frontend application for ProspectIQ with:
- ✅ 5 fully functional screens
- ✅ 10+ reusable components
- ✅ Comprehensive mock data (Acme Financial + 3 stub companies)
- ✅ Complete routing and navigation
- ✅ Tailwind CSS styling with your design tokens
- ✅ Interactive elements (chat widget, expandable cards, tabs)

---

## How to Run It

### Step 1: Install Node.js

**You need Node.js to run this project.** Choose one option:

**Option A: Install via Homebrew** (Recommended for Mac)
```bash
# 1. Install Homebrew (if you don't have it)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 2. Install Node.js
brew install node

# 3. Verify installation
node --version
npm --version
```

**Option B: Download from NodeJS.org**
1. Go to https://nodejs.org/
2. Download the **LTS version** for macOS
3. Run the installer
4. Restart your terminal

---

### Step 2: Install Project Dependencies

Open Terminal and run:

```bash
cd /Users/shlokgoel/prospectiq-frontend
npm install
```

This will install all required packages (React, Vite, Tailwind, React Router).

---

### Step 3: Start the Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

---

### Step 4: Open in Browser

Open your browser and go to:
```
http://localhost:5173
```

**You should see the ProspectIQ Dashboard!** 🎉

---

## What to Test

### 1. Navigation
- Click sidebar links (Dashboard, Prospect Search, Alerts)
- Click "View Profile" buttons on company cards
- Click "Pre-Meeting Brief" button

### 2. Chat Widget
- Click the 💬 button (bottom right)
- Click a recent company to trigger loading state
- Wait 2 seconds to see the result with Trigger Card
- Click "Expand to see all gaps"
- Click "Full Profile ↗" to navigate to company page

### 3. Company Profile
- Scroll through all sections
- Click on gap cards to expand/collapse
- Switch between tabs (Gaps, Compliance, Signals, Industry Context)
- Switch between email templates (Pain-Based, Regulation-Based, Build vs Buy)
- Click "Copy to Clipboard" to copy email

### 4. Pre-Meeting Brief
- Navigate to `/meeting/acme-financial`
- See countdown timer
- Review attendee cards
- Check objectives checklist
- Read "Don't Do This" section

### 5. Alert Feed
- Click "Alerts & Signals" in sidebar
- Click filter tabs (All, Compliance, Funding, etc.)
- Click "View Company Profile" on any alert

---

## Sharing with Your Team

### Option 1: Push to GitHub

```bash
cd /Users/shlokgoel/prospectiq-frontend

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ProspectIQ frontend"

# Connect to GitHub repo
git remote add origin https://github.com/YOUR_USERNAME/prospectiq-frontend.git

# Push
git push -u origin main
```

### Option 2: Share as ZIP

```bash
cd /Users/shlokgoel
zip -r prospectiq-frontend.zip prospectiq-frontend -x "*/node_modules/*" -x "*/.git/*"
```

Send the `prospectiq-frontend.zip` file to your team.

They just need to:
1. Unzip
2. Run `npm install`
3. Run `npm run dev`

---

## Deploy to Web (Optional)

### Deploy to Vercel (Free, 2 minutes)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd /Users/shlokgoel/prospectiq-frontend
vercel
```

Follow the prompts. You'll get a live URL like:
```
https://prospectiq-frontend.vercel.app
```

### Deploy to Netlify (Free, drag & drop)

1. Build the project:
   ```bash
   npm run build
   ```

2. Go to https://app.netlify.com/drop

3. Drag the `dist/` folder into the browser

4. Get instant live URL!

---

## Troubleshooting

### "npm: command not found"
→ Install Node.js first (see Step 1)

### "Port 5173 already in use"
```bash
lsof -ti:5173 | xargs kill -9
npm run dev
```

### "Cannot find module 'react'"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tailwind styles not loading
```bash
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

---

## What's Next

### To add real data:

1. **Create API client**
   ```javascript
   // src/api/client.js
   export async function fetchCompany(id) {
     const response = await fetch(`YOUR_API_URL/companies/${id}`);
     return response.json();
   }
   ```

2. **Replace mock data in components**
   ```javascript
   // Instead of:
   import { acmeFinancial } from '../../data/mockData';
   
   // Use:
   const [company, setCompany] = useState(null);
   useEffect(() => {
     fetchCompany(companyId).then(setCompany);
   }, [companyId]);
   ```

3. **Add loading states**
   ```javascript
   {loading ? <Spinner /> : <CompanyProfile company={company} />}
   ```

### To integrate Claude AI:

The mock data structure matches the Claude AI output schema from your brief. When you connect to your backend:

1. Backend calls Claude API with company data
2. Claude returns JSON (already matches `mockData.js` structure)
3. Frontend receives and renders it automatically

---

## File Locations

**All code is in:**
```
/Users/shlokgoel/prospectiq-frontend/
```

**To edit:**
- Open in VS Code: `code /Users/shlokgoel/prospectiq-frontend`
- Or any text editor

**Key files:**
- `src/data/mockData.js` - All mock company data
- `src/App.jsx` - Routing configuration
- `src/components/screens/*.jsx` - All screen components

---

## Questions?

Check `README.md` for detailed documentation or reach out to the team!

**You're all set! 🚀**
