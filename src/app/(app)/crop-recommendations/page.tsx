import { Lightbulb } from 'lucide-react';
import RecommendationForm from '@/components/recommendations/recommendation-form';

export default function CropRecommendationsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Lightbulb className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-headline">Personalized Crop Recommendations</h1>
          <p className="text-muted-foreground">Get AI-driven advice on the best crops for your farm.</p>
        </div>
      </div>
      <RecommendationForm />
    </div>
  );
}