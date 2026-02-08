'use client';

import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-8 sm:px-16 bg-white dark:bg-zinc-950 sm:items-start">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600">
            <svg
              className="h-7 w-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
          </div>
          <span className="text-2xl font-semibold text-black dark:text-zinc-50">
            SummaryBot
          </span>
        </div>

        <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left w-full">
          <h1 className="max-w-md text-4xl sm:text-5xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50">
            Get daily summaries of your Telegram conversations
          </h1>
          <p className="max-w-md text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
            Add the bot to your Telegram and receive concise summaries of your chats. 
            Simply use the command <code className="rounded bg-zinc-100 px-2 py-1 text-sm font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">/summary [date]</code> to get started.
          </p>
          <div className="flex flex-col gap-4 text-base text-zinc-600 dark:text-zinc-400">
            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">•</span>
              <span>Add the bot to any chat or group</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">•</span>
              <span>Bot listens and processes messages automatically</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">•</span>
              <span>Request summaries anytime with simple commands</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row w-full sm:w-auto">
          {/* Primary CTA - Opens bot in Telegram */}
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-white transition-colors hover:bg-blue-700 sm:w-[200px]"
            href="https://t.me/YOUR_BOT_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.121.099.155.232.171.326.016.094.036.308.02.475z"/>
            </svg>
            Add to Telegram
          </a>
          {/* Secondary CTA - Smooth scrolls to #usage section below */}
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-6 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-zinc-800 sm:w-[158px]"
            href="#usage"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('usage')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            How to Use
          </a>
        </div>
      </main>

      <section id="usage" className="w-full bg-zinc-100 dark:bg-zinc-900 py-24">
        <div className="mx-auto max-w-3xl px-8 sm:px-16">
          <h2 className="mb-12 text-3xl font-semibold text-black dark:text-zinc-50">
            Usage Instructions
          </h2>
          <div className="space-y-8 text-zinc-600 dark:text-zinc-400">
            <div className="rounded-lg bg-white p-8 dark:bg-zinc-950 shadow-sm">
              <h3 className="mb-4 text-lg font-medium text-black dark:text-zinc-50">
                Get a summary for a specific date:
              </h3>
              <code className="block rounded bg-zinc-50 p-4 text-sm dark:bg-zinc-900">
                /summary January 15, 2024
              </code>
            </div>
            <div className="rounded-lg bg-white p-8 dark:bg-zinc-950 shadow-sm">
              <h3 className="mb-4 text-lg font-medium text-black dark:text-zinc-50">
                Other supported formats:
              </h3>
              <div className="space-y-3">
                <code className="block rounded bg-zinc-50 p-3 text-sm dark:bg-zinc-900">
                  /summary today
                </code>
                <code className="block rounded bg-zinc-50 p-3 text-sm dark:bg-zinc-900">
                  /summary yesterday
                </code>
                <code className="block rounded bg-zinc-50 p-3 text-sm dark:bg-zinc-900">
                  /summary Feb 8
                </code>
              </div>
            </div>
            <p className="text-base leading-relaxed">
              The bot will automatically listen to messages in your chat and generate summaries when requested. 
              All dates should be in plain English format.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black py-16">
        <div className="mx-auto max-w-3xl px-8 sm:px-16">
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-between sm:items-start">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600">
                  <svg
                    className="h-5 w-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                </div>
                <span className="text-lg font-semibold text-black dark:text-zinc-50">
                  SummaryBot
                </span>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xs leading-relaxed">
                Automated daily summaries for your Telegram conversations.
              </p>
            </div>
            
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-black dark:text-zinc-50 mb-1">
                Contact
              </h3>
              <a 
                href="mailto:support@summarybot.com" 
                className="text-sm text-zinc-600 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 transition-colors"
              >
                support@summarybot.com
              </a>
              <a 
                href="https://t.me/hivemind_adnan_bot" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-600 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 transition-colors"
              >
                @YourSupport
              </a>
            </div>
          </div>
          
          <div className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <p className="text-xs text-zinc-500 dark:text-zinc-500 text-center sm:text-left">
              © {new Date().getFullYear()} SummaryBot. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}