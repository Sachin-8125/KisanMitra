import { ShoppingCart, IndianRupee } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const mockCrops = [
  {
    id: 1,
    name: 'Wheat',
    price: 2050,
    unit: 'quintal',
    image: 'https://picsum.photos/seed/wheat/400/300',
    stock: 'High',
    type: 'Rabi',
  },
  {
    id: 2,
    name: 'Rice (Basmati)',
    price: 3500,
    unit: 'quintal',
    image: 'https://picsum.photos/seed/rice/400/300',
    stock: 'Medium',
    type: 'Kharif',
  },
  {
    id: 3,
    name: 'Tomatoes',
    price: 1800,
    unit: 'quintal',
    image: 'https://picsum.photos/seed/tomatoes/400/300',
    stock: 'Low',
    type: 'Vegetable',
  },
  {
    id: 4,
    name: 'Potatoes',
    price: 1500,
    unit: 'quintal',
    image: 'https://picsum.photos/seed/potatoes/400/300',
    stock: 'High',
    type: 'Vegetable',
  },
  {
    id: 5,
    name: 'Sugarcane',
    price: 315,
    unit: 'quintal',
    image: 'https://picsum.photos/seed/sugarcane/400/300',
    stock: 'High',
    type: 'Kharif',
  },
  {
    id: 6,
    name: 'Cotton',
    price: 5500,
    unit: 'quintal',
    image: 'https://picsum.photos/seed/cotton/400/300',
    stock: 'Medium',
    type: 'Kharif',
  },
];

export default function MarketplacePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <ShoppingCart className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-headline">Marketplace</h1>
          <p className="text-muted-foreground">Connect directly with buyers and get real-time prices.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCrops.map((crop) => (
          <Card key={crop.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
            <CardHeader className="p-0">
              <Image
                src={crop.image}
                alt={crop.name}
                width={400}
                height={300}
                className="rounded-t-lg object-cover aspect-[4/3]"
                data-ai-hint={crop.name.split(' ')[0].toLowerCase()}
              />
            </CardHeader>
            <CardContent className="pt-6 flex-grow">
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl font-headline">{crop.name}</CardTitle>
                <Badge
                  variant={crop.stock === 'High' ? 'default' : crop.stock === 'Medium' ? 'secondary' : 'destructive'}
                  className={crop.stock === 'High' ? 'bg-green-600/80' : ''}
                >
                  {crop.stock} Stock
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1">Type: {crop.type}</p>
              <div className="flex items-center text-2xl font-bold text-primary mt-4">
                <IndianRupee className="h-6 w-6" />
                <span>
                  {crop.price.toLocaleString('en-IN')} / {crop.unit}
                </span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Sell Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}