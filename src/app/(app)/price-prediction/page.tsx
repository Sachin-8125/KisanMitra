import { BarChart2 } from 'lucide-react';
import PricePrediction from '@/components/prediction/price-prediction';

export default function PricePredictionPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <BarChart2 className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-headline">Crop Price Prediction</h1>
          <p className="text-muted-foreground">Forecast future crop prices to sell at the right time.</p>
        </div>
      </div>
      <PricePrediction />
    </div>
  );
}
