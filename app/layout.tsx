import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Product Listing Page | Appscrip',
  description: 'Browse our extensive collection of products with filters, sorting, and pagination.',
  openGraph: {
    title: 'Product Listing Page | Appscrip',
    description: 'High-quality products with advanced filtering and sorting',
    url: 'https://your-live-site-url.com',
    siteName: 'Appscrip',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Product Listing' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Product Listing Page | Appscrip',
    description: 'Browse products with advanced filters.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={metadata.description} />
        <title>{metadata.title}</title>
        <link rel="icon" href="/favicon.ico" />
        {/* Insert additional SEO head tags or structured data below */}
      </head>
      <body>{children}</body>
    </html>
  );
}
