# Sysovo Website - Hostinger Deployment Guide

## Prerequisites

Before deploying to Hostinger, ensure you have:

1. **Hostinger Account** with Node.js hosting plan
2. **MongoDB Atlas Account** (free tier available)
3. **Gmail Account** for email functionality
4. **Domain** connected to Hostinger

---

## Step 1: Prepare MongoDB Database

### 1.1 Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new cluster (Free M0 tier is sufficient)

### 1.2 Configure MongoDB
1. Click **"Database Access"** → Add Database User
   - Username: `sysovo_admin` (or your choice)
   - Password: Generate secure password
   - Save credentials securely

2. Click **"Network Access"** → Add IP Address
   - Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - This is needed for Hostinger servers

3. Click **"Database"** → Connect → Connect your application
   - Copy the connection string
   - Example: `mongodb+srv://username:password@cluster.mongodb.net/sysovo?retryWrites=true&w=majority`

---

## Step 2: Configure Gmail for Email Sending

### 2.1 Enable Gmail App Password
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Security → 2-Step Verification (Enable it if not already)
3. Search for "App passwords"
4. Generate app password for "Mail"
5. Copy the 16-character password (no spaces)

### 2.2 Email Configuration
- **Email User**: Your Gmail address (e.g., `info@sysovo.com`)
- **Email Password**: The 16-character app password

---

## Step 3: Build Your Next.js Application

### 3.1 Install Dependencies
```bash
cd c:\Users\4star\Downloads\Sysovo-Official-shaheer-update\Sysovo-Official-shaheer-update
npm install
```

### 3.2 Create Production Environment File
Create `.env` file in root directory:

```env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sysovo?retryWrites=true&w=majority

# Email Configuration
EMAIL_USER=info@sysovo.com
EMAIL_PASSWORD=your-16-char-app-password

# Site URL
NEXT_PUBLIC_SITE_URL=https://sysovo.com

# Environment
NODE_ENV=production
```

### 3.3 Build the Application
```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

---

## Step 4: Deploy to Hostinger

### Method A: Using Hostinger's Node.js Hosting (Recommended)

#### 4.1 Access Hostinger Control Panel
1. Login to Hostinger
2. Go to **Hosting** → Select your plan
3. Click **Advanced** → **Node.js**

#### 4.2 Create Node.js Application
1. Click **"Create Application"**
2. Configure:
   - **Node.js Version**: Select latest (18.x or higher)
   - **Application Mode**: Production
   - **Application Root**: `/public_html/sysovo` (or your choice)
   - **Application URL**: Your domain (e.g., `sysovo.com`)
   - **Application Startup File**: `server.js`

#### 4.3 Upload Your Files

**Option 1: Using File Manager**
1. Go to **File Manager** in Hostinger
2. Navigate to your application root folder
3. Upload these files/folders:
   - `.next` folder (entire folder)
   - `public` folder (entire folder)
   - `package.json`
   - `package-lock.json`
   - `next.config.mjs`
   - `server.js` (create this - see below)

**Option 2: Using FTP/SFTP**
1. Get FTP credentials from Hostinger
2. Use FileZilla or similar FTP client
3. Upload the same files as above

#### 4.4 Create Server.js File

Create `server.js` in your root directory:

```javascript
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('Internal server error');
    }
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(\`> Ready on http://\${hostname}:\${port}\`);
  });
});
```

#### 4.5 Configure Environment Variables
1. In Hostinger Node.js panel, find **"Environment Variables"**
2. Add each variable from your `.env` file:
   ```
   MONGODB_URI = mongodb+srv://...
   EMAIL_USER = info@sysovo.com
   EMAIL_PASSWORD = your-app-password
   NEXT_PUBLIC_SITE_URL = https://sysovo.com
   NODE_ENV = production
   ```

#### 4.6 Install Dependencies on Server
1. Open **SSH Access** in Hostinger (or use Terminal in File Manager)
2. Navigate to your application folder:
   ```bash
   cd public_html/sysovo
   ```
3. Install dependencies:
   ```bash
   npm install --production
   ```

#### 4.7 Start the Application
1. In Hostinger Node.js panel, click **"Start Application"**
2. Or via SSH:
   ```bash
   npm start
   ```

---

### Method B: Static Export (Alternative - Limited API Support)

If Node.js hosting is not available, you can use static export (Note: This won't work with contact form API):

```bash
npm run build
npm run export
```

Upload the `out` folder contents to `public_html`.

---

## Step 5: Configure Domain & SSL

### 5.1 Domain Setup
1. Go to **Domains** in Hostinger
2. Point domain to your hosting
3. Update DNS if needed (usually automatic)

### 5.2 SSL Certificate
1. Hostinger provides free SSL
2. Go to **SSL** section
3. Enable SSL for your domain
4. Force HTTPS redirect

---

## Step 6: Verify Deployment

### 6.1 Test Website
1. Visit your domain: `https://sysovo.com`
2. Check all pages load correctly
3. Test contact form submission
4. Verify emails are being sent

### 6.2 Check Logs
- Hostinger Node.js panel → View Logs
- Look for any errors

---

## Troubleshooting

### Contact Form Not Working
- **Check Environment Variables**: Ensure `EMAIL_USER`, `EMAIL_PASSWORD`, `MONGODB_URI` are set
- **Gmail App Password**: Make sure you're using app password, not regular password
- **MongoDB IP Whitelist**: Verify 0.0.0.0/0 is allowed
- **Check Server Logs**: Look for specific error messages

### Site Not Loading
- **Node.js Version**: Ensure Node.js 18+ is selected
- **Port Configuration**: Check if port 3000 or custom port is used
- **Dependencies**: Run `npm install` again on server
- **Build Errors**: Check build logs for errors

### Images Not Displaying
- Ensure `public` folder is uploaded correctly
- Check file paths in code (should be `/assets/images/...`)

### Slow Performance
- Enable caching in Hostinger
- Use CDN if available
- Optimize images (already using Next.js Image optimization)

---

## Post-Deployment Checklist

- [ ] Website loads on https://sysovo.com
- [ ] All pages are accessible (Home, About, Services, Projects, FAQ, Contact)
- [ ] Contact form sends emails to both user and admin
- [ ] Contact submissions saved to MongoDB
- [ ] SSL certificate is active (green padlock)
- [ ] Custom cursor works properly
- [ ] Mobile responsive design works
- [ ] Google Maps embed loads correctly
- [ ] All images display correctly
- [ ] Social media links work

---

## Maintenance & Updates

### To Update Website:
1. Make changes locally
2. Test thoroughly: `npm run dev`
3. Build: `npm run build`
4. Upload new `.next` folder via FTP/File Manager
5. Restart application in Hostinger Node.js panel

### Backup:
- Regular MongoDB backups via Atlas
- Download site files periodically
- Keep local copy of latest working version

---

## Support Contacts

- **Hostinger Support**: [https://www.hostinger.com/support](https://www.hostinger.com/support)
- **MongoDB Support**: [https://www.mongodb.com/support](https://www.mongodb.com/support)
- **Next.js Documentation**: [https://nextjs.org/docs](https://nextjs.org/docs)

---

## Environment Variables Summary

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `EMAIL_USER` | Gmail address for sending emails | `info@sysovo.com` |
| `EMAIL_PASSWORD` | Gmail app password | `abcd efgh ijkl mnop` |
| `NEXT_PUBLIC_SITE_URL` | Your website URL | `https://sysovo.com` |
| `NODE_ENV` | Environment mode | `production` |

---

## Quick Start Commands

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for errors
npm run lint
```

---

**Deployment Complete!** 🚀

Your Sysovo website should now be live on Hostinger with:
- ✅ Fast contact form with email notifications
- ✅ MongoDB database integration
- ✅ Optimized performance
- ✅ SSL security
- ✅ Custom cursor functionality
- ✅ Responsive design

For any issues, refer to the troubleshooting section or contact Hostinger support.
