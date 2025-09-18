import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Leaf,
  BarChart,
  ShoppingCart,
  Wheat,
  Carrot,
  Apple,
  Vegan,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const valueProps = [
  {
    icon: ShieldCheck,
    title: "Blockchain Traceability",
    description:
      "Verify the origin and journey of every product with immutable blockchain records.",
  },
  {
    icon: Leaf,
    title: "Empowering Farmers",
    description:
      "Ensuring fair prices and direct market access for our agricultural producers.",
  },
  {
    icon: BarChart,
    title: "Data-Driven Insights",
    description:
      "Leverage analytics for better crop management, pricing, and compliance.",
  },
];

const categories = [
  { name: "Cereals", icon: Wheat },
  { name: "Vegetables", icon: Carrot },
  { name: "Fruits", icon: Apple },
  { name: "Organic", icon: Vegan },
];

const featuredFarmers = PlaceHolderImages.filter((img) =>
  img.id.startsWith("farmer")
).slice(0, 3);
const featuredProducts = PlaceHolderImages.filter((img) =>
  img.id.startsWith("product")
).slice(0, 4);
const heroImage = PlaceHolderImages.find((img) => img.id === "hero-1");

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
            The Future of Agriculture is Here.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            AgriChain connects farmers, producers, and consumers through a
            secure, transparent, and efficient blockchain-powered marketplace.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="font-bold">
              <Link href="/marketplace">
                Explore Marketplace <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-bold">
              <Link href="/login">Sign In / Register</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valueProps.map((prop) => (
              <div key={prop.title} className="flex flex-col items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  <prop.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-headline mt-6 text-2xl font-semibold">
                  {prop.title}
                </h3>
                <p className="mt-2 text-muted-foreground">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center mb-12">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category) => (
              <Link href="/marketplace" key={category.name}>
                <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-6 flex flex-col items-center justify-center">
                    <category.icon className="h-12 w-12 text-primary mb-4 transition-transform duration-300 group-hover:scale-110" />
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products Carousel */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center mb-12">
            Trending Products
          </h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {featuredProducts.map((product, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <Card className="overflow-hidden group">
                      <div className="relative h-60 w-full">
                        <Image
                          src={product.imageUrl}
                          alt={product.description}
                          data-ai-hint={product.imageHint}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold text-lg">
                          Fresh Organic {product.description}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          From Sunnyvale Farms
                        </p>
                        <div className="flex justify-between items-center mt-4">
                          <Badge variant="secondary">Verified</Badge>
                          <Button variant="ghost" asChild>
                            <Link href="/product/1">
                              View Details <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Featured Farmers */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center mb-12">
            Meet Our Farmers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredFarmers.map((farmer, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="relative h-24 w-24 mx-auto rounded-full overflow-hidden border-4 border-primary/20">
                    <Image
                      src={farmer.imageUrl}
                      alt={farmer.description}
                      data-ai-hint={farmer.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardTitle className="pt-4 font-headline text-2xl">
                    {farmer.description}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Specializing in organic vegetables and grains. 5+ years on
                    AgriChain.
                  </p>
                  <Button variant="outline" className="mt-4" asChild>
                    <Link href="/farmer/1">View Profile</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary/10">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-headline font-bold">
            Join the Agricultural Revolution
          </h2>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            Whether you are a farmer, a producer, or a consumer, AgriChain is
            your gateway to a more transparent and sustainable food system.
          </p>
          <Button size="lg" className="mt-6 font-bold" asChild>
            <Link href="/login">
              Get Started Now
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
