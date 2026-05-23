# 🎓 College Recommender

A modern web application to help students find their perfect engineering college in India based on JEE scores, preferences, and budget.

## 🌟 Features

- **Personalized Recommendations**: Get college suggestions based on your JEE percentile, board marks, and preferences
- **Explore Colleges**: Browse 200+ engineering colleges with advanced filters
- **Compare Colleges**: Side-by-side comparison of up to 4 colleges
- **Budget-Friendly**: Filter by annual tuition fees
- **Location-Based**: Find colleges by region (North, South, East, West, Central India)

## 🚀 Live Demo

Deploy this project using any of the methods below to see it in action.

## 📁 Project Structure

```
├── index.html              # Homepage
├── css/
│   └── style.css           # Main stylesheet
├── js/
│   └── colleges-data.js    # College data loader
├── data/
│   └── colleges.csv        # College database (200+ colleges)
├── pages/
│   ├── recommender.html    # Recommendation engine
│   ├── explore.html        # Browse all colleges
│   └── compare.html        # Compare colleges
└── README.md
```

## 🛠️ Deployment Options

### Option 1: GitHub Pages (Recommended)

1. Push this project to a GitHub repository
2. Go to **Settings** → **Pages**
3. Set Source to **Deploy from a branch**
4. Select **main** branch and **/ (root)** folder
5. Click **Save**
6. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify

1. Push to GitHub/GitLab/Bitbucket
2. Go to [Netlify](https://netlify.com) and click "Add new site"
3. Connect your repository
4. Deploy settings:
   - Build command: _(leave empty)_
   - Publish directory: `.`
5. Click **Deploy**

### Option 3: Vercel

1. Push to GitHub
2. Go to [Vercel](https://vercel.com) and import your repository
3. Framework Preset: **Other**
4. Click **Deploy**

### Option 4: Cloudflare Pages

1. Push to GitHub
2. Go to Cloudflare Dashboard → Pages
3. Create a project and connect your repository
4. Build settings:
   - Build command: _(leave empty)_
   - Build output directory: `.`
5. Deploy

### Option 5: Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize project
firebase init hosting
# Select: Use an existing project or create a new one
# Public directory: .
# Single-page app: No
# Overwrite index.html: No

# Deploy
firebase deploy
```

## 💻 Local Development

To run locally, you need a local server (due to CSV fetch):

**Using Python:**
```bash
cd /path/to/project
python3 -m http.server 8080
# Open http://localhost:8080
```

**Using Node.js:**
```bash
npx serve .
# or
npx http-server .
```

**Using VS Code:**
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

## 📊 Data

The college data is stored in `data/colleges.csv` with the following columns:
- `name`: College name
- `type`: IIT, NIT, IIIT, State, Private, IISER
- `jee_percentile`: Required JEE percentile cutoff
- `board_percentage`: Required 12th board percentage
- `tuition`: Annual tuition in INR
- `location`: Region (North/South/East/West/Central)
- `city`: City name
- `majors`: Available branches (comma-separated)
- `acceptance_rate`: Acceptance rate percentage
- `ranking`: NIRF ranking
- `placements_avg`: Average placement package in LPA
- `placements_highest`: Highest placement package in LPA

### Adding/Editing Colleges

1. Open `data/colleges.csv` in Excel or Google Sheets
2. Add/edit rows following the existing format
3. Save as CSV (UTF-8)

## 🔧 Customization

### Changing Colors

Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #ff4b5c;      /* Accent color */
    --bg-primary: #121212;          /* Background */
    --bg-secondary: #1e1e1e;        /* Cards background */
    --text-primary: #ffffff;        /* Main text */
    --text-secondary: #b3b3b3;      /* Muted text */
}
```

### Adding More Colleges

Edit `data/colleges.csv` and add new rows. No code changes needed!

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 📄 License

MIT License - Feel free to use and modify for your projects.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

Made with ❤️ for students | © 2024 College Recommender
