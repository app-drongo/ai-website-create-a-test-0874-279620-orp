import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Example Tech',
  description: 'Elevate your business with our innovative solutions',
  keywords: ['saas', 'software', 'technology', 'features', 'landing page'],
  openGraph: {
    title: 'Example Tech',
    description: 'Elevate your business with our innovative solutions',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>

        <main className="min-h-screen">
          {children}
        </main>

      </body>
    </html>
  )
}