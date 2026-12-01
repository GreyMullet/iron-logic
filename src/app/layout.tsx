import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'

import './globals.css'

const geistSans=Geist({
    variable: '--font-geist-sans',
    subsets: ['latin']
})

const geistMono=Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin']
})

export const metadata: Metadata={
    title: {
        default: 'Ironlogic — Training, considered',
        template: '%s | Ironlogic'
    },
    description: 'A strength training system built around your numbers, history and capacity.'
}

const themeInitializationScript=`
    (function () {
        try {
            var theme = localStorage.getItem('ironlogic-theme') || 'light';
            var isDark = theme === 'dark';
            document.documentElement.classList.toggle('dark', isDark);
            document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
        } catch (_) {
            document.documentElement.classList.remove('dark');
            document.documentElement.dataset.theme = 'light';
        }
    })();
`

export default function RootLayout({ children }: LayoutProps<'/'>){
    return(
      <html
          lang="en"
          className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
          suppressHydrationWarning
      >
          <head>
              <Script
                  id="ironlogic-theme-init"
                  strategy="beforeInteractive"
              >
                  {themeInitializationScript}
              </Script>
          </head>
      
          <body className="min-h-full flex flex-col">
              {children}
          </body>
      </html>
    )
}
