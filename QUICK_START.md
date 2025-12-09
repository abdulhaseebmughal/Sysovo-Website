# 🚀 Quick Start Guide - Deploy to Hostinger in 30 Minutes

## Step 1: MongoDB Setup (5 minutes)

1. **Go to**: https://www.mongodb.com/cloud/atlas/register
2. **Create free account** and new cluster (M0 Free)
3. **Database Access** → Add user:
   - Username: `sysovo_admin`
   - Password: Generate strong password → Copy it!
4. **Network Access** → Add IP: `0.0.0.0/0` (Allow from anywhere)
5. **Database** → Connect → Copy connection string:
   ```
   mongodb+srv://sysovo_admin:YOUR_PASSWORD@cluster.mongodb.net/sysovo?retryWrites=true&w=majority
   ```

---

## Step 2: Gmail Setup (3 minutes)

1. **Go to**: https://myaccount.google.com/security
2. Enable **2-Step Verification** (if not already)
3. Search for **"App passwords"**
4. Generate new app password for **"Mail"**
5. **Copy the 16-character password** (no spaces)

---

## Step 3: Build Your Project (2 minutes)

1. Open terminal in project folder:
   ```bash
   cd c:\Users\4star\Downloads\Sysovo-Official-shaheer-update\Sysovo-Official-shaheer-update
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build production:
   ```bash
   npm run build
   ```

---

## Step 4: Hostinger Setup (10 minutes)

### A. Create Node.js App
1. Login to Hostinger → **Hosting** → Your plan
2. **Advanced** → **Node.js**
3. **Create Application**:
   - Node.js version: **18.x or higher**
   - Mode: **Production**
   - Root: `/public_html/sysovo`
   - URL: Your domain (e.g., `sysovo.com`)
   - Startup file: `server.js`

### B. Add Environment Variables
In Hostinger Node.js panel, add these:

```
MONGODB_URI = mongodb+srv://sysovo_admin:PASSWORD@cluster.mongodb.net/sysovo?retryWrites=true&w=majority
EMAIL_USER = info@sysovo.com
EMAIL_PASSWORD = your-16-char-app-password
NEXT_PUBLIC_SITE_URL = https://sysovo.com
NODE_ENV = production
```

---

## Step 5: Upload Files (5 minutes)

### Option A: File Manager (Easier)
1. Hostinger → **File Manager**
2. Navigate to `/public_html/sysovo`
3. Upload these folders/files:
   - `.next` folder (entire folder after build)
   - `public` folder
   - `src` folder
   - `package.json`
   - `package-lock.json`
   - `next.config.mjs`
   - `server.js`
   - `tsconfig.json`

### Option B: FTP (Faster for large files)
1. Get FTP credentials from Hostinger
2. Use FileZilla or similar
3. Upload same files as above

---

## Step 6: Install & Start (5 minutes)

1. **Open SSH** in Hostinger (or Terminal in File Manager)

2. Navigate to app folder:
   ```bash
   cd public_html/sysovo
   ```

3. Install dependencies:
   ```bash
   npm install --production
   ```

4. Start application:
   - Via Panel: Click **"Start Application"**
   - Or SSH: `npm start`

---

## Step 7: Configure Domain & SSL (5 minutes)

1. **Domains** in Hostinger → Point domain to hosting
2. **SSL** → Enable free SSL certificate
3. Enable **Force HTTPS redirect**
4. Wait 5-10 minutes for propagation

---

## Step 8: Test Everything (5 minutes)

### Test Checklist:
- [ ] Visit: https://sysovo.com (homepage loads)
- [ ] Click all menu items (About, Services, Projects, FAQ, Contact)
- [ ] Fill contact form with test data
- [ ] Submit form
- [ ] Check if you get success message
- [ ] Check admin email (should receive notification)
- [ ] Check test email (should receive confirmation)
- [ ] Check MongoDB Atlas → Browse Collections (should see new entry)

---

## ✅ Done! Your Website is Live!

### What You Have Now:
✅ Fast Next.js website on Hostinger
✅ Working contact form with email notifications
✅ MongoDB database storing submissions
✅ SSL certificate (HTTPS)
✅ Optimized performance
✅ Custom cursor
✅ Fully responsive design

---

## Troubleshooting

### Contact Form Not Working?
```bash
# Check logs in Hostinger Node.js panel
# Verify environment variables are correct
# Check MongoDB IP whitelist: 0.0.0.0/0
# Test Gmail app password separately
```

### 500 Error?
```bash
# SSH into server
cd public_html/sysovo
npm install --production
npm run build
# Restart app in Hostinger panel
```

### Images Not Loading?
- Ensure `public` folder is uploaded
- Check file paths (case-sensitive on Linux)
- Clear browser cache

---

## Need Help?

1. **Hostinger Support**: Available 24/7 via live chat
2. **Check Logs**: Hostinger Node.js Panel → View Logs
3. **Review Guide**: See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions

---

## Maintenance

### To Update Website:
```bash
# 1. Make changes locally
# 2. Test: npm run dev
# 3. Build: npm run build
# 4. Upload new .next folder to Hostinger
# 5. Restart application
```

### Monitor:
- Check emails daily
- Test contact form weekly
- Backup MongoDB monthly
- Update dependencies quarterly

---

**Congratulations! You're now live on Hostinger! 🎉**

Visit your website: **https://sysovo.com**
