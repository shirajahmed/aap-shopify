'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  AppProvider,
  Page,
  Card,
  ResourceList,
  ResourceItem,
  Thumbnail,
  Text,
  Badge,
  Button,
  Banner,
  ProgressBar,
  InlineStack,
  BlockStack,
  Spinner,
} from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';
import { useSearchParams } from 'next/navigation';

interface ProductImage {
  id: string;
  alt: string | null;
  image: { url: string } | null;
}

interface Product {
  id: string;
  title: string;
  media: { edges: Array<{ node: ProductImage }> };
}

interface GeneratingState {
  [imageId: string]: 'loading' | 'done' | 'error';
}

export default function DashboardPage() {
  const params = useSearchParams();
  const shop = params.get('shop') ?? '';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [usage, setUsage] = useState<{ count: number; limit: number } | null>(null);
  const [generating, setGenerating] = useState<GeneratingState>({});
  const [results, setResults] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  // Load products and usage on mount
  useEffect(() => {
    if (!shop) return;
    Promise.all([
      fetch(`/api/products?shop=${shop}`).then((r) => r.json()),
      fetch(`/api/usage?shop=${shop}`).then((r) => r.json()),
    ])
      .then(([productsData, usageData]) => {
        setProducts(productsData.products ?? []);
        setUsage(usageData);
      })
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false));
  }, [shop]);

  const handleGenerate = useCallback(
    async (product: Product, image: ProductImage) => {
      if (!image.image?.url) return;
      setGenerating((s) => ({ ...s, [image.id]: 'loading' }));

      const res = await fetch('/api/alt-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shop,
          productId: product.id,
          imageId: image.id,
          imageUrl: image.image.url,
          productTitle: product.title,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setResults((s) => ({ ...s, [image.id]: data.altText }));
        setGenerating((s) => ({ ...s, [image.id]: 'done' }));
        // Refresh usage counter
        fetch(`/api/usage?shop=${shop}`)
          .then((r) => r.json())
          .then(setUsage);
      } else {
        setGenerating((s) => ({ ...s, [image.id]: 'error' }));
        setError(data.error ?? 'Generation failed');
      }
    },
    [shop],
  );

  const usedUp = usage ? usage.count >= usage.limit : false;

  return (
    <AppProvider i18n={enTranslations}>
      <Page title="AI Image ALT Text Optimizer">
        <BlockStack gap="400">
          {/* Usage meter */}
          {usage && (
            <Card>
              <BlockStack gap="200">
                <InlineStack align="space-between">
                  <Text as="p" variant="bodyMd" fontWeight="semibold">
                    Free tier usage
                  </Text>
                  <Text as="p" variant="bodyMd">
                    {usage.count} / {usage.limit} images this month
                  </Text>
                </InlineStack>
                <ProgressBar
                  progress={(usage.count / usage.limit) * 100}
                  tone={usedUp ? 'critical' : 'highlight'}
                />
                {usedUp && (
                  <Text as="p" variant="bodySm" tone="critical">
                    Monthly limit reached. Upgrade to Pro for unlimited generations.
                  </Text>
                )}
              </BlockStack>
            </Card>
          )}

          {error && (
            <Banner tone="critical" onDismiss={() => setError(null)}>
              {error}
            </Banner>
          )}

          {loading ? (
            <Card>
              <InlineStack align="center">
                <Spinner size="large" />
              </InlineStack>
            </Card>
          ) : (
            <Card>
              <ResourceList
                resourceName={{ singular: 'product', plural: 'products' }}
                items={products}
                emptyState={
                  <Text as="p" variant="bodyMd" tone="subdued">
                    No products with images found.
                  </Text>
                }
                renderItem={(product) => {
                  const images = product.media.edges.map((e) => e.node);
                  const firstImage = images[0];

                  return (
                    <ResourceItem
                      id={product.id}
                      media={
                        firstImage?.image?.url ? (
                          <Thumbnail
                            source={firstImage.image.url}
                            alt={firstImage.alt ?? product.title}
                            size="medium"
                          />
                        ) : undefined
                      }
                      name={product.title}
                    >
                      <BlockStack gap="300">
                        <Text as="h3" variant="bodyMd" fontWeight="semibold">
                          {product.title}
                        </Text>

                        {images.map((img) => {
                          if (!img.image?.url) return null;
                          const state = generating[img.id];
                          const newAlt = results[img.id];
                          const currentAlt = newAlt ?? img.alt;

                          return (
                            <InlineStack key={img.id} gap="300" align="start" blockAlign="center">
                              <Thumbnail
                                source={img.image.url}
                                alt={currentAlt ?? ''}
                                size="small"
                              />
                              <BlockStack gap="100">
                                {currentAlt ? (
                                  <InlineStack gap="200" blockAlign="center">
                                    <Text as="p" variant="bodySm">
                                      {currentAlt}
                                    </Text>
                                    {newAlt && <Badge tone="success">Updated</Badge>}
                                  </InlineStack>
                                ) : (
                                  <Badge tone="warning">No alt text</Badge>
                                )}
                              </BlockStack>
                              <Button
                                size="slim"
                                loading={state === 'loading'}
                                disabled={usedUp || state === 'loading'}
                                onClick={() => handleGenerate(product, img)}
                              >
                                {state === 'done' ? 'Regenerate' : 'Generate'}
                              </Button>
                            </InlineStack>
                          );
                        })}
                      </BlockStack>
                    </ResourceItem>
                  );
                }}
              />
            </Card>
          )}
        </BlockStack>
      </Page>
    </AppProvider>
  );
}
