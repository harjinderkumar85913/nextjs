// app/layout.js or app/layout.jsx
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ABC Hair Saloon - Best Salon in Bhikhowal",
  description: "ABC Hair Saloon provides professional men's and baby haircuts in Bhikhowal. Book your appointment today!",
  keywords: "ABC Hair Saloon, Best Salon Bhikhowal, Men's Haircut Bhikhowal, Baby Haircut Bhikhowal, Hair Styling Bhikhowal",
  openGraph: {
    title: "ABC Hair Saloon - Best Salon in Bhikhowal",
    description: "Professional men's and baby haircuts in Bhikhowal. Premium grooming services at ABC Hair Saloon.",
   
    siteName: "ABC Hair Saloon",
   
    locale: "en_US",
    type: "website",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Bootstrap CSS */}
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />

        {/* External CSS */}
        <link rel="stylesheet" href="/css/style.css" />

        {/* Favicon */}
        <link
          rel="icon"
          href="https://cdn-icons-png.flaticon.com/128/17365/17365673.png"
        />

        {/* Bootstrap Icons */}
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
          rel="stylesheet"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HairSalon",
              "name": "ABC Hair Saloon",
              "image": "https://yourwebsite.com/images/salon-banner.jpg",
              "priceRange": "₹₹",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Your Street Address",
                "addressLocality": "Bhikhowal",
                "addressRegion": "Punjab",
                "postalCode": "XXXXXX",
                "addressCountry": "IN"
              },
              "telephone": "+91XXXXXXXXXX",
             
              "openingHours": "Mo,Tu,We,Th,Fr,Sa 09:00-20:00",
              "sameAs": [
                "https://www.facebook.com/yourpage",
                "https://www.instagram.com/yourpage"
              ]
            })
          }}
          />
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}

        {/* Bootstrap JS */}
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
      </body>
    </html>
  );
}
