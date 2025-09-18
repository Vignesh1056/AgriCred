'use server';
/**
 * @fileOverview An AI agent for estimating crop yield and pricing for farmers.
 *
 * - estimateCropYieldAndPricing - A function that handles the crop yield and pricing estimation process.
 */

import {ai} from '@/ai/genkit';
import { EstimateCropYieldAndPricingInput, EstimateCropYieldAndPricingInputSchema, EstimateCropYieldAndPricingOutput, EstimateCropYieldAndPricingOutputSchema } from '@/ai/types';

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
