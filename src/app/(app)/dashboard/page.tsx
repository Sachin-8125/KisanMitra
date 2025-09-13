import { Lightbulb, BarChart2, ShoppingCart, Cloud, Sun, CloudRain } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <WelcomeBanner />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <WeatherWidget />
        <QuickLinks />
      </div>
      <FeaturedInsight />
    </div>
  );
}

function WelcomeBanner() {
  return (
    <Card className="relative overflow-hidden bg-primary/90 text-primary-foreground">
      <CardContent className="p-6">
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold font-headline">Welcome back, Farmer!</h1>
            <p className="text-lg text-primary-foreground/90">
              Here&aposs your farm&aposs overview for today. Let&aposs make it a productive day.
            </p>
            <Button variant="secondary" asChild>
              <Link href="/reports">View Detailed Reports</Link>
            </Button>
          </div>
          <div className="mb-4 md:mb-0">
            <Image
              src="https://picsum.photos/seed/farm/300/200"
              alt="Farm landscape"
              width={300}
              height={200}
              className="rounded-lg shadow-lg"
              data-ai-hint="farm landscape"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function WeatherWidget() {
  const weatherForecast = [
    { day: 'Mon', Icon: Sun, temp: '28°C' },
    { day: 'Tue', Icon: Cloud, temp: '26°C' },
    { day: 'Wed', Icon: Sun, temp: '30°C' },
    { day: 'Thu', Icon: CloudRain, temp: '24°C' },
    { day: 'Fri', Icon: Sun, temp: '29°C' },
  ];

  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>5-Day Weather Forecast</CardTitle>
        <CardDescription>Plan your activities accordingly.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between text-center">
          {weatherForecast.map(({ day, Icon, temp }) => (
            <div key={day} className="flex flex-col items-center space-y-2">
              <span className="font-medium text-sm">{day}</span>
              <Icon className="h-8 w-8 text-accent" />
              <span className="text-sm text-muted-foreground">{temp}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function QuickLinks() {
  const links = [
    { href: '/price-prediction', Icon: BarChart2, label: 'Predict Prices', description: 'Forecast crop market values' },
    { href: '/crop-recommendations', Icon: Lightbulb, label: 'Get Advice', description: 'Find the best crops for your land' },
    { href: '/marketplace', Icon: ShoppingCart, label: 'Marketplace', description: 'Connect with buyers directly' },
  ];
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Your farming tools, one click away.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {links.map((link) => (
          <Link href={link.href} key={link.href} className="block h-full">
            <div className="group rounded-lg border p-4 text-center hover:bg-card/80 hover:shadow-md transition-all h-full flex flex-col justify-center items-center">
              <link.Icon className="h-8 w-8 mb-2 text-primary" />
              <p className="font-semibold">{link.label}</p>
              <p className="text-xs text-muted-foreground">{link.description}</p>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}

function FeaturedInsight() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="text-accent" />
          <span>Featured Insight</span>
        </CardTitle>
        <CardDescription>AI-powered tip of the day to boost your yield.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Based on current market trends, the demand for organic turmeric is expected to rise by 15% in the next
          quarter. Consider allocating a small plot for a trial run. Our{' '}
          <Link href="/crop-recommendations" className="text-primary underline hover:no-underline">
            recommendation tool
          </Link>{' '}
          can provide a detailed plan.
        </p>
      </CardContent>
    </Card>
  );
}
