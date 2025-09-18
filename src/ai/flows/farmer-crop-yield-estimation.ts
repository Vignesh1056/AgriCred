'use server';
/**
 * @fileOverview An AI agent for estimating crop yield and pricing for farmers.
 *
 * - estimateCropYieldAndPricing - A function that handles the crop yield and pricing estimation process.
 * - EstimateCropYieldAndPricingInput - The input type for the estimateCropYieldAndPricing function.
 * - EstimateCropYieldAndPricingOutput - The return type for the estimateCropYieldAndPricing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const EstimateCropYieldAndPricingInputSchema = z.object({
  cropType: z.string().describe('The type of crop (e.g., wheat, rice, corn).'),
  quantity: z.number().describe('The quantity of the crop in appropriate units (e.g., tons, bushels).'),
  quality: z.string().describe('A description of the crop quality (e.g., excellent, good, average).'),
  location: z.string().describe('The geographical location where the crop is grown.'),
  historicalYield: z.number().optional().describe('The average yield for the crop in the given location over the past 5 years. Optional.'),
  marketPrice: z.number().optional().describe('The current market price for the crop. Optional.'),
});
export type EstimateCropYieldAndPricingInput = z.infer<typeof EstimateCropYieldAndPricingInputSchema>;

const EstimateCropYieldAndPricingOutputSchema = z.object({
  estimatedYield: z.number().describe('The estimated crop yield based on the input parameters.'),
  estimatedPrice: z.number().describe('The estimated price for the crop based on the estimated yield, quality and market conditions.'),
  suggestedActions: z.string().describe('Suggested actions for the farmer to improve yield and pricing.'),
});
export type EstimateCropYieldAndPricingOutput = z.infer<typeof EstimateCropYieldAndPricingOutputSchema>;

export async function estimateCropYieldAndPricing(input: EstimateCropYieldAndPricingInput): Promise<EstimateCropYieldAndPricingOutput> {
  return estimateCropYieldAndPricingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'estimateCropYieldAndPricingPrompt',
  input: {schema: EstimateCropYieldAndPricingInputSchema},
  output: {schema: EstimateCropYieldAndPricingOutputSchema},
  prompt: `You are an expert agricultural advisor, helping farmers estimate their crop yield and pricing.

  Based on the crop type, quantity, quality, location, and historical yield data, estimate the expected crop yield and pricing.

  Also, suggest actions that the farmer can take to improve yield and pricing.

  Crop Type: {{{cropType}}}
  Quantity: {{{quantity}}}
  Quality: {{{quality}}}
  Location: {{{location}}}
  Historical Yield: {{{historicalYield}}}
  Market Price: {{{marketPrice}}}

  Provide the output in JSON format.
  `,
});

const estimateCropYieldAndPricingFlow = ai.defineFlow(
  {
    name: 'estimateCropYieldAndPricingFlow',
    inputSchema: EstimateCropYieldAndPricingInputSchema,
    outputSchema: EstimateCropYieldAndPricingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
