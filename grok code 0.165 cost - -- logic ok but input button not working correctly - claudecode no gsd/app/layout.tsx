import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Amazon PPC Bid Optimizer',
  description: 'Optimize your Amazon PPC campaign bids with placement-specific strategies',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans">
        <main className="flex-1">
          {children}
        </main>
        <footer className="py-6 px-4 bg-white border-t border-gray-200">
          <div className="container mx-auto text-center">
            <p className="text-sm text-gray-500">
              Amazon PPC Bid Optimizer - Built with Claude Code
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}