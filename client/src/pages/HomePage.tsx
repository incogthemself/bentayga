import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { SignupPopup } from "@/components/SignupPopup";
import type { Product } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

interface HomePageProps {
  featuredProducts: (Product & { details?: any })[];
  onQuickAdd: (product: Product) => void;
}

export default function HomePage({ featuredProducts, onQuickAdd }: HomePageProps) {
  const [showSignupPopup, setShowSignupPopup] = useState(false);

  const { data: currentUser } = useQuery({
    queryKey: ["/api/auth/me"],
    retry: false,
  });

  useEffect(() => {
    if (!currentUser) {
      const timer = setTimeout(() => {
        setShowSignupPopup(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentUser]);

  const categories = [
    { name: "ALL", href: "/collections" },
    { name: "HOODIES", href: "/collections?category=hoodies" },
    { name: "T-SHIRTS", href: "/collections?category=t-shirts" },
    { name: "JEWELRY", href: "/collections?category=jewelry" },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-space-noir text-white mb-6 animate-in fade-in duration-700">
            DREAMS IN THE SKY
          </h1>
          <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-2xl mx-auto animate-in fade-in duration-700 delay-200">
            Premium streetwear for those who dare to stand out. Limited editions, maximum impact.
          </p>
          <Link href="/collections">
            <Button
              size="lg"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-heading tracking-wide text-base px-8 py-6 animate-in fade-in duration-700 delay-300"
              data-testid="button-shop-collections"
            >
              SHOP COLLECTIONS
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl tracking-space-noir text-white mb-4">
            EXPLORE THE COSMOS
          </h2>
          <p className="text-white/60">
            Discover our carefully curated collection of premium streetwear pieces.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <Link key={category.name} href={category.href}>
              <Button
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 font-heading tracking-wide"
                data-testid={`button-category-${category.name.toLowerCase()}`}
              >
                {category.name}
              </Button>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="border border-white/10 rounded-lg p-12 text-center">
          <h3 className="font-heading text-2xl sm:text-3xl tracking-space-noir text-white mb-4">
            LIMITED. EXCLUSIVE. YOURS.
          </h3>
          <p className="text-white/60 max-w-2xl mx-auto mb-8">
            Each piece is crafted with precision and released in limited quantities.
            Once they're gone, they're gone forever. Join us in the void.
          </p>
          <Link href="/about">
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 font-heading tracking-wide"
              data-testid="button-learn-more"
            >
              LEARN MORE
            </Button>
          </Link>
        </div>
      </section>

      <SignupPopup 
        isOpen={showSignupPopup} 
        onClose={() => setShowSignupPopup(false)} 
      />
    </div>
  );
}
