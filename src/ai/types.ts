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

export const EstimateCropYieldAndPricingOutputSchema = z.object({
    estimatedYield: z.number().describe('The estimated crop yield based on the input parameters.'),
    estimatedPrice: z.number().describe('The estimated price for the crop based on the estimated yield, quality and market conditions.'),
    suggestedActions: z.string().describe('Suggested actions for the farmer to improve yield and pricing.'),
});
export type EstimateCropYieldAndPricingOutput = z.infer<typeof EstimateCropYieldAndPricingOutputSchema>;
