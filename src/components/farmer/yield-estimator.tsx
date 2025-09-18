"use client";

import { useFormState } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { createEstimate } from "@/actions/estimate-yield";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    formAction(formData);
  };
  
  useEffect(() => {
    if (state.message) {
      setIsSubmitting(false);
      if (state.message === "success") {
        formRef.current?.reset();
      }
    }
  }, [state]);


  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Crop Details</CardTitle>
          <CardDescription>
            Provide information about your crop for estimation.
          </CardDescription>
        </CardHeader>
          <form ref={formRef} action={formAction} onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cropType">Crop Type</Label>
                  <Input id="cropType" name="cropType" placeholder="e.g., Wheat, Rice, Corn" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity (in tons)</Label>
                  <Input id="quantity" name="quantity" type="number" placeholder="e.g., 50" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quality">Quality Description</Label>
                  <Textarea id="quality" name="quality" placeholder="e.g., Excellent, good moisture, no pests" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" name="location" placeholder="e.g., Punjab, India" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="historicalYield">Historical Yield (tons/hectare, optional)</Label>
                  <Input id="historicalYield" name="historicalYield" type="number" placeholder="e.g., 4.5" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="marketPrice">Current Market Price ($/ton, optional)</Label>
                  <Input id="marketPrice" name="marketPrice" type="number" placeholder="e.g., 250" />
                </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full font-bold" disabled={isSubmitting}>
                {isSubmitting ? 'Estimating...' : 'Get Estimation'}
              </Button>
            </CardFooter>
          </form>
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
