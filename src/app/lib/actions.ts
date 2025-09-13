'use server';

import {
  predictCropPrice,
  type PredictCropPriceInput,
  type PredictCropPriceOutput,
} from '@/ai/flows/crop-price-prediction';
import {
  getPersonalizedCropRecommendation,
  type PersonalizedCropRecommendationInput,
  type PersonalizedCropRecommendationOutput,
} from '@/ai/flows/personalized-crop-recommendation';
import { z } from 'zod';

const cropRecommendationSchema = z.object({
  landSize: z.coerce.number().positive('Land size must be a positive number.'),
  climate: z.string().min(3, 'Climate is required.'),
  soilType: z.string().min(3, 'Soil type is required.'),
  location: z.string().min(2, 'Location is required.'),
});

export async function getRecommendationAction(
  prevState: any,
  formData: FormData
): Promise<{ message: string | null; data: PersonalizedCropRecommendationOutput | null; errorFields?: any }> {
  const validatedFields = cropRecommendationSchema.safeParse({
    landSize: formData.get('landSize'),
    climate: formData.get('climate'),
    soilType: formData.get('soilType'),
    location: formData.get('location'),
  });

  if (!validatedFields.success) {
    const errorFields = validatedFields.error.flatten().fieldErrors;
    const firstError = Object.values(errorFields)[0]?.[0];
    return {
      message: firstError || 'Invalid input.',
      data: null,
      errorFields,
    };
  }

  try {
    const result = await getPersonalizedCropRecommendation(validatedFields.data);
    return { message: 'success', data: result };
  } catch (error) {
    return { message: 'An error occurred while getting recommendations.', data: null };
  }
}

const pricePredictionSchema = z.object({
  crop: z.string().min(3, 'Crop name is required.'),
  location: z.string().min(2, 'Location is required.'),
});

export async function getPricePredictionAction(
  prevState: any,
  formData: FormData
): Promise<{ message: string | null; data: PredictCropPriceOutput | null; errorFields?: any }> {
  const validatedFields = pricePredictionSchema.safeParse({
    crop: formData.get('crop'),
    location: formData.get('location'),
  });

  if (!validatedFields.success) {
    const errorFields = validatedFields.error.flatten().fieldErrors;
    const firstError = Object.values(errorFields)[0]?.[0];
    return {
      message: firstError || 'Invalid input.',
      data: null,
      errorFields,
    };
  }

  try {
    const result = await predictCropPrice(validatedFields.data);
    return { message: 'success', data: result };
  } catch (error) {
    return { message: 'An error occurred while predicting prices.', data: null };
  }
}