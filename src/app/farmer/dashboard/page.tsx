import { YieldEstimator } from "@/components/farmer/yield-estimator";

export default function FarmerDashboardPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold font-headline mb-6">Crop Yield & Price Estimator</h2>
      <p className="text-muted-foreground mb-6 max-w-2xl">
        Use our AI-powered tool to estimate your crop yield and potential market price. Fill in the details about your crop to get started. The more information you provide, the more accurate the estimation will be.
      </p>
      <YieldEstimator />
    </div>
  );
}
