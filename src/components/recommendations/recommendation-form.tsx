'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getRecommendationAction } from '@/app/lib/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Leaf } from 'lucide-react';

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
      Get Recommendations
    </Button>
  );
}

export default function RecommendationForm() {
  const [state, formAction] = useActionState(getRecommendationAction, initialState);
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
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <form action={formAction} ref={formRef}>
          <CardHeader>
            <CardTitle>Farm Details</CardTitle>
            <CardDescription>Provide details about your farm to get personalized crop recommendations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="landSize">Land Size (in acres)</Label>
              <Input id="landSize" name="landSize" type="number" step="0.1" placeholder="e.g., 5" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="climate">Climate</Label>
              <Input id="climate" name="climate" placeholder="e.g., Tropical, Temperate" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="soilType">Soil Type</Label>
              <Input id="soilType" name="soilType" placeholder="e.g., Loamy, Clay, Sandy" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" placeholder="e.g., Punjab, India" required />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Recommendations</CardTitle>
          <CardDescription>Our AI's suggestions will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {state.data ? (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-2">Recommended Crops</h3>
                <ul className="space-y-2">
                  {state.data.recommendedCrops.map((crop) => (
                    <li key={crop} className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-primary" />
                      <span>{crop}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Reasoning</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">{state.data.reasoning}</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center bg-muted/50 rounded-lg p-4">
              <p className="text-muted-foreground">
                Your personalized recommendations will be shown here once you submit the form.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
