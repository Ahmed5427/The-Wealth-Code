import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Wealth Code | The Money Secrets They Never Taught You',
  description:
    'Educating young adults on side hustles, passive income, and financial freedom. Join 50,000+ students cracking the code to financial freedom.',
  keywords:
    'financial education, side hustles, passive income, wealth building, money, financial freedom',
  authors: [{ name: 'The Wealth Code' }],
  openGraph: {
    title: 'The Wealth Code | The Money Secrets They Never Taught You',
    description:
      'Educating young adults on side hustles, passive income, and financial freedom.',
    url: 'https://thewealthcode.online',
    siteName: 'The Wealth Code',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Wealth Code | The Money Secrets They Never Taught You',
    description:
      'Educating young adults on side hustles, passive income, and financial freedom.',
  },
  metadataBase: new URL('https://thewealthcode.online'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — loaded by browser at runtime */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,700;1,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-black text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
