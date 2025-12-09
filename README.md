# Sysovo - Digital Marketing & Web Development Agency

![Sysovo](./public/assets/images/logo.png)

Modern, fast, and SEO-optimized Next.js website for Sysovo digital marketing agency.

## 🚀 Features

- ⚡ **Lightning Fast** - Built with Next.js 15 and optimized for speed
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🎨 **Custom Cursor** - Unique Figma-style cursor for better UX
- 📧 **Contact Form** - Instant email notifications with Nodemailer
- 💾 **MongoDB Integration** - Stores all contact submissions
- 🔒 **SSL Ready** - Security headers and HTTPS support
- 🎭 **Smooth Animations** - Framer Motion powered animations
- 🖼️ **Optimized Images** - Next.js Image component with lazy loading
- 📊 **SEO Optimized** - Meta tags, schema, and performance optimized

## 📋 Pages

- **Home** - Hero section, services overview, who we are, projects showcase
- **About** - Company information and team
- **Services** - Detailed service offerings
- **Projects** - Portfolio of completed work
- **FAQ** - Frequently asked questions
- **Contact** - Contact form with email integration

## 🛠️ Tech Stack

- **Framework**: Next.js 15.3.1
- **Language**: TypeScript
- **Styling**: Bootstrap 5.3.5 + Custom CSS
- **Animation**: Framer Motion
- **Database**: MongoDB (via Mongoose)
- **Email**: Nodemailer (Gmail)
- **Icons**: Bootstrap Icons
- **Carousel**: React Slick

## 📦 Installation

### Prerequisites
- Node.js 18.x or higher
- npm or yarn
- MongoDB Atlas account
- Gmail account with app password

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Sysovo-Official-shaheer-update
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create `.env` file in root:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sysovo?retryWrites=true&w=majority
   EMAIL_USER=info@sysovo.com
   EMAIL_PASSWORD=your-16-char-app-password
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NODE_ENV=development
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   ```
   http://localhost:3000
   ```

## 🚀 Deployment

### Deploy to Hostinger

Follow our comprehensive guides:
- **Quick Start**: [QUICK_START.md](./QUICK_START.md) - 30-minute deployment
- **Detailed Guide**: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Step-by-step instructions
- **Checklist**: [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) - Pre/post deployment checklist

### Build for Production

```bash
# Install dependencies
npm install

# Build production version
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
sysovo-official/
├── public/                 # Static files (images, fonts, etc.)
│   └── assets/
│       ├── images/
│       ├── css/
│       └── js/
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── (defaultLayout)/  # Pages
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── faq/
│   │   │   ├── project/
│   │   │   ├── service/
│   │   │   └── page.tsx      # Homepage
│   │   ├── api/              # API routes
│   │   │   └── contact/
│   │   │       └── route.ts  # Contact form handler
│   │   ├── Components/       # React components
│   │   │   ├── About/
│   │   │   ├── Blog/
│   │   │   ├── Common/
│   │   │   ├── Contact/
│   │   │   ├── Footer/
│   │   │   ├── Header/
│   │   │   ├── HeroBanner/
│   │   │   ├── Project/
│   │   │   ├── Services/
│   │   │   ├── WhoWeAre/
│   │   │   └── ...
│   │   └── layout.tsx        # Root layout
│   ├── lib/                  # Utilities
│   │   └── db.ts            # MongoDB connection
│   └── models/              # MongoDB models
│       └── Contact.ts       # Contact form model
├── .env.example             # Environment variables template
├── .gitignore              # Git ignore rules
├── next.config.mjs         # Next.js configuration
├── package.json            # Dependencies
├── server.js              # Production server
├── tsconfig.json          # TypeScript config
├── DEPLOYMENT_GUIDE.md    # Deployment guide
├── DEPLOYMENT_CHECKLIST.md # Deployment checklist
├── QUICK_START.md         # Quick deployment guide
└── README.md              # This file
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `EMAIL_USER` | Gmail address for sending emails | Yes |
| `EMAIL_PASSWORD` | Gmail app password (16 chars) | Yes |
| `NEXT_PUBLIC_SITE_URL` | Your website URL | Yes |
| `NODE_ENV` | Environment (development/production) | Yes |

### Next.js Config

Key configurations in `next.config.mjs`:
- Image optimization
- Security headers
- Compression
- Performance optimizations

## 📧 Contact Form

The contact form features:
- ✅ Real-time validation
- ✅ Spam protection
- ✅ Email to admin with form details
- ✅ Confirmation email to user
- ✅ MongoDB storage
- ✅ Error handling
- ✅ Fast response (parallel processing)

## 🎨 Customization

### Update Branding
- Logo: `/public/assets/images/logo.png`
- Favicon: `/public/favicon.ico`
- Colors: Update in CSS files in `/public/assets/css/`

### Update Content
- Homepage: `/src/app/(defaultLayout)/page.tsx`
- About: `/src/app/(defaultLayout)/about/page.tsx`
- Services: `/src/app/Components/Services/`
- Projects: `/src/app/Components/Project/`

### Update Contact Info
- Contact page: `/src/app/Components/Contact/Contact.tsx`
- Footer: `/src/app/Components/Footer/Footer.tsx`
- Email templates: `/src/app/api/contact/route.ts`

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Contact Form Issues
- Verify environment variables
- Check Gmail app password (not regular password)
- Ensure MongoDB IP whitelist includes your server IP
- Check server logs for specific errors

### Performance Issues
- Enable compression in hosting
- Optimize images (use WebP format)
- Check database query performance
- Enable caching

## 📝 Scripts

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm start            # Start production server (uses server.js)
npm run start:next   # Start production server (uses next start)
npm run lint         # Run ESLint
npm run production   # Start with NODE_ENV=production
```

## 🔒 Security

- HTTPS enforced in production
- Environment variables for sensitive data
- Security headers configured
- XSS protection
- CSRF protection via Next.js
- Input validation on forms
- MongoDB injection protection

## 📊 Performance

- **Lighthouse Score**: 90+ (Production)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Total Bundle Size**: Optimized with code splitting

## 🤝 Support

For issues or questions:
1. Check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
2. Review [QUICK_START.md](./QUICK_START.md)
3. Contact Hostinger support (24/7)
4. Check MongoDB Atlas documentation

## 📄 License

Private - All rights reserved by Sysovo

## 👨‍💻 Development Team

Developed by Sysovo Team
- Website: https://sysovo.com
- Email: info@sysovo.com
- Phone: +1 (289) 236-8271

---

**Version**: 1.0.0
**Last Updated**: December 2024
**Status**: ✅ Production Ready
