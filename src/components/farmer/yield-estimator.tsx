"use client";

import { useFormState } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EstimateCropYieldAndPricingInput, EstimateCropYieldAndPricingInputSchema } from "@/ai/flows/farmer-crop-yield-estimation";
import { createEstimate } from "@/actions/estimate-yield";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { DollarSign, BarChart, Lightbulb, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const initialState = {
  message: "",
  data: null,
  error: null,
};

export function YieldEstimator() {
  const [state, formAction] = useFormState(createEstimate, initialState);

  const form = useForm<EstimateCropYieldAndPricingInput>({
    resolver: zodResolver(EstimateCropYieldAndPricingInputSchema),
    defaultValues: {
      cropType: "",
      quantity: 0,
      quality: "",
      location: "",
      historicalYield: undefined,
      marketPrice: undefined,
    },
  });
  
  const { formState: { isSubmitting } } = form;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Crop Details</CardTitle>
          <CardDescription>
            Provide information about your crop for estimation.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form action={formAction}>
            <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="cropType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Wheat, Rice, Corn" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quantity (in tons)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 50" {...field} onChange={e => field.onChange(parseFloat(e.target.value))}/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quality"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quality Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Excellent, good moisture, no pests" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Punjab, India" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="historicalYield"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Historical Yield (tons/hectare, optional)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 4.5" {...field} onChange={e => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="marketPrice"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Market Price ($/ton, optional)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 250" {...field} onChange={e => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full font-bold" disabled={isSubmitting}>
                {isSubmitting ? 'Estimating...' : 'Get Estimation'}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="bg-primary/5">
        <CardHeader>
          <CardTitle className="font-headline text-xl">AI Estimation</CardTitle>
          <CardDescription>
            Results from our AI-powered analysis will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSubmitting && (
             <div className="space-y-6">
                <div className="space-y-2">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-10 w-1/2" />
                </div>
                 <div className="space-y-2">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-10 w-1/2" />
                </div>
                 <div className="space-y-2">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-20 w-full" />
                </div>
             </div>
          )}
          {!isSubmitting && state.data && (
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-green-500/10 p-3 rounded-full flex-shrink-0">
                    <BarChart className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-muted-foreground">Estimated Yield</h4>
                  <p className="text-2xl font-bold">{state.data.estimatedYield.toLocaleString()} tons</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-500/10 p-3 rounded-full flex-shrink-0">
                    <DollarSign className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-muted-foreground">Estimated Price</h4>
                  <p className="text-2xl font-bold">${state.data.estimatedPrice.toLocaleString()} / ton</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-yellow-500/10 p-3 rounded-full flex-shrink-0">
                    <Lightbulb className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-muted-foreground">Suggested Actions</h4>
                  <p className="text-sm">{state.data.suggestedActions}</p>
                </div>
              </div>
            </div>
          )}
          {!isSubmitting && state.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Estimation Failed</AlertTitle>
              <AlertDescription>
                {state.message} Please check your inputs and try again.
              </AlertDescription>
            </Alert>
          )}
           {!isSubmitting && !state.data && !state.error && (
            <div className="text-center text-muted-foreground py-10">
                <p>Your results will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
