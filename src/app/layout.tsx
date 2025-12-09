import { Source_Sans_3, Roboto } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "slick-carousel/slick/slick.css";
import "./assets/main.css";

// Optimized font loading with preload and fallback
const source_sans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--heading-font',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--body-font',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
});

export const metadata = {
  title: {
    absolute: '',
    default: 'Sysovo | Digital Marketing, SEO Services, Custom Web Development & Software Solutions',
    template: '%s | Sysovo',
  },
  description: 'At Sysovo, we grow your business with digital marketing, SEO, web development, software solutions, social media marketing, and brand design.',
  openGraph: {
    title: 'Sysovo | Digital Marketing, SEO Services, Custom Web Development & Software Solutions',
    description: 'At Sysovo, we grow your business with digital marketing, SEO, web development, software solutions, social media marketing, and brand design.',
  },
};

export default function RootLayout({ children } : any ) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="author" content="Sysovo" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="icon" href="/favicon.ico" sizes="any" />

        {/* DNS prefetch and preconnect for performance */}
        <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />

        {/* Font Awesome - preload for performance */}
        <link
          rel="preload"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          as="style"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className={`${source_sans.variable} ${roboto.variable}`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
