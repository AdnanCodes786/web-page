import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SummaryBot - Daily Telegram Chat Summaries',
  description: 'Get daily summaries of your Telegram conversations. Simple command-based bot that listens and summarizes your chats.',
  keywords: 'telegram bot, chat summary, daily summary, message summarizer, telegram assistant',
  openGraph: {
    title: 'SummaryBot - Daily Telegram Chat Summaries',
    description: 'Get daily summaries of your Telegram conversations with simple commands.',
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
      <body className={inter.className}>{children}</body>
    </html>
  )
}