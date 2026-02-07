import type { Metadata } from 'next';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.testmasters.com'),
  title: {
    default: 'TestMasters - SAT, PSAT, ACT, PE & FE Exam Prep Courses',
    template: '%s | TestMasters',
  },
  description:
    'TestMasters offers top-rated SAT, PSAT, ACT, PE Civil, and FE Civil exam preparation courses with a 200-point score increase guarantee. In-person, live online, and on-demand options available.',
  keywords:
    'SAT prep, PSAT prep, PE Civil exam, FE Civil exam, test preparation, score improvement guarantee, TestMasters',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'TestMasters Educational Services',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <ThemeToggle />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
