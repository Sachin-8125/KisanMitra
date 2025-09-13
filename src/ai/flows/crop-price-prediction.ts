'use server';

/**
 * @fileOverview Predicts crop prices for the next week.
 *
 * - predictCropPrice - A function that predicts the crop price.
 * - PredictCropPriceInput - The input type for the predictCropPrice function.
 * - PredictCropPriceOutput - The return type for the predictCropPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictCropPriceInputSchema = z.object({
  crop: z.string().describe('The crop to predict the price for.'),
  location: z.string().describe('The location where the crop is being sold.'),
});
export type PredictCropPriceInput = z.infer<typeof PredictCropPriceInputSchema>;

const PricePredictionSchema = z.object({
  date: z.string().describe('The date for the price prediction (YYYY-MM-DD).'),
  price: z.number().describe('The predicted price for the crop on that date.'),
});

const PredictCropPriceOutputSchema = z.object({
  predictions: z.array(PricePredictionSchema).describe('The predicted prices for the next 7 days.'),
});
export type PredictCropPriceOutput = z.infer<typeof PredictCropPriceOutputSchema>;

export async function predictCropPrice(input: PredictCropPriceInput): Promise<PredictCropPriceOutput> {
  return predictCropPriceFlow(input);
}

const predictCropPricePrompt = ai.definePrompt({
  name: 'predictCropPricePrompt',
  input: {schema: PredictCropPriceInputSchema},
  output: {schema: PredictCropPriceOutputSchema},
  prompt: `You are an expert in agricultural economics and can accurately predict crop prices.

  Provide a prediction for the next 7 days for the following crop and location:
  Crop: {{{crop}}}
  Location: {{{location}}}

  The output should be a JSON array of price predictions for each day for the next 7 days.
  Each object in the array should contain the date (YYYY-MM-DD) and the predicted price.
`,
});

const predictCropPriceFlow = ai.defineFlow(
  {
    name: 'predictCropPriceFlow',
    inputSchema: PredictCropPriceInputSchema,
    outputSchema: PredictCropPriceOutputSchema,
  },
  async input => {
    const {output} = await predictCropPricePrompt(input);
    return output!;
  }
);