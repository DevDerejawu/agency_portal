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
  title: 'AgencyPortal - Websites for Freelancers & Agencies',
description: 'Professional websites for solo freelancers and agencies. Built fast, hosted free and starting from 9,000 ETB.',
icons: {
    icon: '/images/logo.png',  
    apple: '/images/logo.png', 
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const supabase = await createClient();


  const {
    data: {
      user
    },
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
          <Toaster position="top-right"/>
          <FloatingContactButton /> 
        </AuthProvider>
      </body>
    </html>
  );
}
