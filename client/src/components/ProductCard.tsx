import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@shared/schema";
import { useState } from "react";
import { useCurrency } from "@/lib/CurrencyContext";

interface ProductCardProps {
  product: Product & { details?: any };
  onQuickAdd?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickAdd }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { convertPrice, formatPrice } = useCurrency();

  const getStatusBadge = () => {
    if (product.status === "sold-out") {
      return <Badge className="bg-red-900/80 text-white border-red-700">SOLD OUT</Badge>;
    }
    if (product.status === "coming-soon") {
      return <Badge className="bg-white/10 text-white border-white/20">COMING SOON</Badge>;
    }
    return null;
  };

  const getImagePath = () => {
    const images = product.images || [];
    if (images.length === 0) return "/uploads/placeholder.png";
    return images[0].startsWith('/') ? images[0] : `/attached_assets/generated_images/${images[0]}`;
  };

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${product.id}`}
    >
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square bg-card/30 rounded-lg overflow-hidden border border-white/10 mb-4">
          <img
            src={getImagePath()}
            alt={product.name}
            className="w-full h-full object-cover product-glow"
            loading="lazy"
          />
          {getStatusBadge() && (
            <div className="absolute top-4 right-4">{getStatusBadge()}</div>
          )}
        </div>
      </Link>

      <div className="space-y-2">
        <Link href={`/product/${product.id}`}>
          <h3
            className="font-heading text-sm sm:text-base tracking-wide text-white cursor-pointer hover:text-white/80 transition-colors"
            data-testid={`text-product-name-${product.id}`}
          >
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between gap-2">
          <p
            className="text-lg font-semibold text-white"
            data-testid={`text-product-price-${product.id}`}
          >
            {formatPrice(convertPrice(parseFloat(product.price.toString())))}
          </p>
          {product.status === "available" && onQuickAdd && (
            <Button
              variant="outline"
              size="sm"
              className={`border-white/20 text-white hover:bg-white/10 transition-all ${
                isHovered ? "opacity-100" : "opacity-0 md:opacity-0"
              }`}
              onClick={(e) => {
                e.preventDefault();
                onQuickAdd(product);
              }}
              data-testid={`button-quick-add-${product.id}`}
            >
              QUICK ADD
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
