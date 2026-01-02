# Aerovex Dashboard - Simple Upload

**The ACTUALLY simple version - just click and upload!** 🚀

## How It Works

1. **Click "Upload New Data"** button
2. **Select your CSV file**
3. **Done!** Everyone sees the update instantly ✅

No tokens, no GitHub setup, no configuration - JUST UPLOAD!

---

## 🚀 Setup (5 Minutes - One Time Only)

### Step 1: Create GitHub Repo

1. Go to GitHub
2. Create new repository: `aerovex-dashboard`
3. Make it **Public**
4. Don't initialize with any files

### Step 2: Upload Files

Upload ALL these files to your GitHub repo:
- `index.html`
- `netlify.toml`
- `package.json`
- `netlify/functions/data.js` (create the `netlify/functions` folders first)

### Step 3: Deploy to Netlify

1. Go to **Netlify.com** → Sign in
2. Click **"Add new site" → "Import an existing project"**
3. Choose **GitHub**
4. Select your `aerovex-dashboard` repo
5. Click **"Deploy site"**
6. Wait 2 minutes for deployment
7. Done! You'll get a URL like: `https://aerovex-dashboard.netlify.app`

---

## 📤 How to Upload Data

### First Upload:

1. Open your dashboard URL
2. Click **"📤 Upload New Data"**
3. Select your CSV file
4. Done! ✅

### Monthly Updates:

1. Edit your CSV file on your computer
2. Open your dashboard
3. Click **"📤 Upload New Data"**
4. Select the updated CSV
5. **Instant update!** Everyone sees new data immediately 🎉

---

## 📊 CSV File Format

Keep this exact structure:

```csv
BUSINESS DATA
Month,Website Sales,Lucas Sales,Affiliate Sales,Recovered Cart Revenue,Meta Ad Spend,Meta Revenue,Google Ad Spend,Google Revenue,Website Traffic,Total Sales on QB
Jan 2025,78425,11953,17122,19972,0,0,5170,41500,7700,102943
Feb 2025,69585,15218,15985,10172,0,0,4001,40600,6300,89474
...

AD CAMPAIGN DATA
Platform,Campaign Name,Cost,Revenue,Clicks,Start Date,End Date
Meta,Meta Campaign 1,1250,9500,1200,12/1/2025,12/31/2025
...
```

Just update the numbers - keep the structure!

---

## ✅ Benefits

✅ **Super Simple** - Just click and upload  
✅ **Instant Updates** - No waiting for deploys  
✅ **Publicly Shareable** - Anyone can view your dashboard  
✅ **No Tokens** - No GitHub setup needed  
✅ **No Code Changes** - Just upload CSV files  

---

## 🔧 Technical Details

- Uses **Netlify Blob Storage** to save your CSV
- **Serverless function** handles uploads
- Data persists forever (until you upload new data)
- **Free tier** is more than enough for monthly updates

---

## ❓ Troubleshooting

**"No data yet" message?**  
→ Upload your first CSV file

**Upload button not working?**  
→ Make sure you deployed to Netlify (not just GitHub)

**Data not showing?**  
→ Check your CSV format (must have "BUSINESS DATA" and "AD CAMPAIGN DATA" headers)

---

**That's it! Deploy once, upload forever.** 🎯
