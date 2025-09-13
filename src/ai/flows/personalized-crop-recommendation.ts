// src/ai/flows/personalized-crop-recommendation.ts
'use server';
/**
 * @fileOverview Personalized crop recommendation flow.
 *
 * This file defines a Genkit flow that provides personalized crop recommendations to farmers based on their land and climate conditions.
 *
 * @exports {
 *   PersonalizedCropRecommendationInput: The input type for the personalized crop recommendation flow.
 *   PersonalizedCropRecommendationOutput: The output type for the personalized crop recommendation flow.
 *   getPersonalizedCropRecommendation: A function that triggers the personalized crop recommendation flow.
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCropRecommendationInputSchema = z.object({
  landSize: z.number().describe('The size of the land in acres.'),
  climate: z.string().describe('The climate conditions of the land.'),
  soilType: z.string().describe('The type of soil on the land.'),
  location: z.string().describe('The geographical location of the farm.'),
});
export type PersonalizedCropRecommendationInput = z.infer<typeof PersonalizedCropRecommendationInputSchema>;

const PersonalizedCropRecommendationOutputSchema = z.object({
  recommendedCrops: z.array(z.string()).describe('A list of recommended crops for the given land and climate conditions.'),
  reasoning: z.string().describe('The reasoning behind the crop recommendations.'),
});
export type PersonalizedCropRecommendationOutput = z.infer<typeof PersonalizedCropRecommendationOutputSchema>;

export async function getPersonalizedCropRecommendation(input: PersonalizedCropRecommendationInput): Promise<PersonalizedCropRecommendationOutput> {
  return personalizedCropRecommendationFlow(input);
}

const personalizedCropRecommendationPrompt = ai.definePrompt({
  name: 'personalizedCropRecommendationPrompt',
  input: {schema: PersonalizedCropRecommendationInputSchema},
  output: {schema: PersonalizedCropRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor. A farmer will provide you with information about their farm, including land size, climate, soil type and location.

  Based on this information, provide a list of the most suitable crops for them to grow, along with a detailed explanation of why you are recommending these crops.

  Land size: {{landSize}} acres
  Climate: {{climate}}
  Soil type: {{soilType}}
  Location: {{location}}

  Please provide the recommendations in a clear and concise manner, focusing on maximizing yield and profitability for the farmer.
  `, 
});

const personalizedCropRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedCropRecommendationFlow',
    inputSchema: PersonalizedCropRecommendationInputSchema,
    outputSchema: PersonalizedCropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await personalizedCropRecommendationPrompt(input);
    return output!;
  }
);
