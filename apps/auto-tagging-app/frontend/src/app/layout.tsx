import type { Metadata } from 'next';
import '@shopify/polaris/build/esm/styles.css';

export const metadata: Metadata = { title: 'Auto Tagging & Store Organization' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
