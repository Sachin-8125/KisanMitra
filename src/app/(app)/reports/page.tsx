import { BarChart2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import SalesChart from '@/components/reports/sales-chart';
import PriceTrendsChart from '@/components/reports/price-trends-chart';

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <BarChart2 className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-headline">Reports & Analytics</h1>
          <p className="text-muted-foreground">Insights into your sales, prices, and market performance.</p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Sales</CardTitle>
            <CardDescription>Your total sales volume (in quintals) over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Crop Price Trends</CardTitle>
            <CardDescription>Price fluctuations for key crops.</CardDescription>
          </CardHeader>
          <CardContent>
            <PriceTrendsChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
