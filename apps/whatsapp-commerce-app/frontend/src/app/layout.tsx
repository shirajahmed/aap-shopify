import type { Metadata } from 'next';
import '@shopify/polaris/build/esm/styles.css';

export const metadata: Metadata = { title: 'WhatsApp Commerce Automation' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
