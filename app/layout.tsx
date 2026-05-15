import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceCheck — Auto-check invoices for tax compliance',
  description: 'Scan contractor invoices for missing tax info, validate W-9 forms, and flag compliance issues before payment.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c3b4e328-a3df-477a-81c2-660cfc56be5b"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
