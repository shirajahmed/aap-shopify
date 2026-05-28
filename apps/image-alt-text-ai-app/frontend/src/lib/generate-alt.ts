import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const FREE_LIMIT = 20; // images/month on free plan

/**
 * Generates SEO-optimised alt text for a product image.
 * Uses gpt-4o-mini vision — cheapest model with image support (~$0.001/image).
 */
export async function generateAltText(
  imageUrl: string,
  productTitle: string,
): Promise<string> {
  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    max_tokens: 60,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: { url: imageUrl, detail: 'low' }, // 'low' = cheapest
          },
          {
            type: 'text',
            text: `Write a concise, SEO-friendly alt text for this product image. Product: "${productTitle}". Max 125 characters. No "image of" prefix. Plain text only.`,
          },
        ],
      },
    ],
  });

  return response.choices[0]?.message?.content?.trim() ?? productTitle;
}

export { FREE_LIMIT };
