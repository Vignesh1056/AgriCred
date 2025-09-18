"use server";

import {
  estimateCropYieldAndPricing,
  EstimateCropYieldAndPricingInputSchema,
} from "@/ai/flows/farmer-crop-yield-estimation";

type FormState = {
  message: string;
  data: Awaited<ReturnType<typeof estimateCropYieldAndPricing>> | null;
  error: string | null;
};

export async function createEstimate(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const data = {
    cropType: formData.get("cropType"),
    quantity: Number(formData.get("quantity")),
    quality: formData.get("quality"),
    location: formData.get("location"),
    historicalYield: formData.get("historicalYield") ? Number(formData.get("historicalYield")) : undefined,
    marketPrice: formData.get("marketPrice") ? Number(formData.get("marketPrice")) : undefined,
  };
  
  const validatedFields = EstimateCropYieldAndPricingInputSchema.safeParse(data);

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.flatten().fieldErrors;
    console.error("Validation errors:", errorMessages);
    return {
      message: "Invalid form data. Please check the fields and try again.",
      data: null,
      error: JSON.stringify(errorMessages),
    };
  }

  try {
    const result = await estimateCropYieldAndPricing(validatedFields.data);
    return {
      message: "success",
      data: result,
      error: null,
    };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return {
      message: "An error occurred during estimation.",
      data: null,
      error: errorMessage,
    };
  }
}
