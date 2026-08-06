import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from 'react-hot-toast';
import "./globals.css";
import { AuthProvider } from "./providers/AuthProvider";
import { createClient } from "./lib/supabase/server";
import { FloatingContactButton } from "@/app/components/FloatingContactButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  verification: {
    google: "o7CpBX2V1nLLVrgfDQUNm0aQf-tFqZia_ZHYYnh9W3I" 
  },
  title: {
    default: 'AgencyPortal - Websites for Freelancers & Agencies',
    template: '%s | AgencyPortal',
  },
  description: 'Professional websites for solo freelancers and agencies. Built fast, hosted free — starting from 9,000 ETB.',
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  // ✅ Open Graph (for social sharing)
  openGraph: {
    title: 'AgencyPortal - Websites for Freelancers & Agencies',
    description: 'Professional websites for solo freelancers and agencies. Built fast, hosted free — starting from 9,000 ETB.',
    url: 'https://agencyportall.vercel.app',
    siteName: 'AgencyPortal',
    images: [
      {
        url: 'https://agencyportall.vercel.app/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AgencyPortal - Professional Websites for Freelancers & Agencies',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  // ✅ Twitter Card (for Twitter sharing)
  twitter: {
    card: 'summary_large_image',
    title: 'AgencyPortal - Websites for Freelancers & Agencies',
    description: 'Professional websites for solo freelancers and agencies. Built fast, hosted free — starting from 9,000 ETB.',
    images: ['https://agencyportall.vercel.app/images/og-image.png'],
  },
  // ✅ Robots (control crawling from metadata)
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  keywords: [
    'agency website',
    'freelance website',
    'digital marketing',
    'bootcamp websites',
    'Ethiopian hosting',
    'agency landing page',
    'Custom Website',
    'Business landing page'
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let sitesLaunched = 0;

  const { count: completedCount, error: completedError } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('project_status', 'completed');

  if (!completedError && completedCount !== null) {
    sitesLaunched = completedCount;
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider user={user} count={Math.max(sitesLaunched, 20)}>
          {children}
          <Toaster position="top-right" />
          <FloatingContactButton />
        </AuthProvider>
      </body>
    </html>
  );
}