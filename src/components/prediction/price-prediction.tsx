'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getPricePredictionAction } from '@/app/lib/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useEffect, useMemo, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import PricePredictionChart from './price-prediction-chart';

const initialState = {
  message: null,
  data: null,
  errorFields: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Predict Prices
    </Button>
  );
}

export default function PricePrediction() {
  const [state, formAction] = useActionState(getPricePredictionAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.message !== 'success') {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: state.message,
        });
      } else {
        // Optionally show a success toast
        // toast({ title: "Success", description: "Price prediction generated." });
      }
    }
  }, [state, toast]);

  const chartData = useMemo(() => {
    return (
      state.data?.predictions.map((p) => ({
        date: new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        price: p.price,
      })) || []
    );
  }, [state.data]);

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <form action={formAction} ref={formRef}>
          <CardHeader>
            <CardTitle>Prediction Inputs</CardTitle>
            <CardDescription>Enter a crop and location to see the 7-day price forecast.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="crop">Crop</Label>
              <Input id="crop" name="crop" placeholder="e.g., Wheat" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Market Location</Label>
              <Input id="location" name="location" placeholder="e.g., Mumbai" required />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>7-Day Price Forecast</CardTitle>
          <CardDescription>Predicted prices for the upcoming week.</CardDescription>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <PricePredictionChart data={chartData} />
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center bg-muted/50 rounded-lg p-4">
              <p className="text-muted-foreground">The price prediction chart will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
