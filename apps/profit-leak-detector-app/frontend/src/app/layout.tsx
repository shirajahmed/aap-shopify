import type { Metadata } from 'next';
import '@shopify/polaris/build/esm/styles.css';

export const metadata: Metadata = { title: 'AI Profit Leak Detector' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
