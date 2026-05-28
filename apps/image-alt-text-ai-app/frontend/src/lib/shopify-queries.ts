// GraphQL queries/mutations for Shopify Admin API

export const GET_PRODUCTS_WITH_IMAGES = /* GraphQL */ `
  query GetProductsWithImages($cursor: String) {
    products(first: 20, after: $cursor) {
      edges {
        node {
          id
          title
          media(first: 10) {
            edges {
              node {
                ... on MediaImage {
                  id
                  alt
                  image { url }
                }
              }
            }
          }
        }
        cursor
      }
      pageInfo { hasNextPage endCursor }
    }
  }
`;

export const UPDATE_PRODUCT_IMAGE_ALT = /* GraphQL */ `
  mutation UpdateProductImageAlt($productId: ID!, $media: [UpdateMediaInput!]!) {
    productUpdateMedia(productId: $productId, media: $media) {
      media {
        ... on MediaImage {
          id
          alt
        }
      }
      userErrors { field message }
    }
  }
`;

export interface ShopifyProduct {
  id: string;
  title: string;
  media: {
    edges: Array<{
      node: {
        id: string;
        alt: string | null;
        image: { url: string } | null;
      };
    }>;
  };
}
