import { redirect } from 'next/navigation';

// Root page — redirect to OAuth if shop param present, else show install prompt
export default function Home({
  searchParams,
}: {
  searchParams: { shop?: string; host?: string };
}) {
  if (searchParams.shop) {
    redirect(`/api/auth?shop=${searchParams.shop}`);
  }

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>AI Image ALT Text Optimizer</h1>
      <p>Install this app from the Shopify App Store.</p>
    </main>
  );
}
