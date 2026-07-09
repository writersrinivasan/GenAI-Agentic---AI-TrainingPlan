import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import { NavLinks } from "@/components/NavLinks";
import { Logo } from "@/components/Logo";
import { logout } from "@/app/login/actions";
import { sha256Hex, SESSION_COOKIE } from "@/lib/auth";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SR's GenAI Studio",
  description: "Curriculum, content library, and day-planner for delivering GenAI & Agentic AI training.",
};

async function getAuthState(): Promise<{ authRequired: boolean; authed: boolean }> {
  const password = process.env.APP_PASSWORD;
  if (!password) return { authRequired: false, authed: true };
  const cookieStore = await cookies();
  const cookie = cookieStore.get(SESSION_COOKIE)?.value;
  return { authRequired: true, authed: cookie === (await sha256Hex(password)) };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { authRequired, authed } = await getAuthState();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <div className="h-1.5 bg-gradient-to-r from-primary via-violet to-blue print:hidden" />
        <header className="border-b border-line bg-white/70 backdrop-blur print:hidden">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Logo size={38} />
              <span>
                <span className="block font-semibold tracking-tight leading-tight">SR&apos;s GenAI Studio</span>
                <span className="block text-xs text-ink-soft leading-tight">Agentic AI Training Console</span>
              </span>
            </Link>
            <div className="flex items-center gap-3">
              {authed && <NavLinks />}
              {authRequired && authed && (
                <form action={logout}>
                  <button className="text-sm text-ink-soft hover:text-primary transition-colors">Sign out</button>
                </form>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
