import { useState } from "react";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@shared/schema";
import { useCurrency } from "@/lib/CurrencyContext";

interface ProductDetailPageProps {
  products: (Product & { details?: any })[];
  onAddToCart: (product: Product, size: string, quantity: number) => void;
  onQuickAdd: (product: Product) => void;
}

export default function ProductDetailPage({
  products,
  onAddToCart,
  onQuickAdd,
}: ProductDetailPageProps) {
  const [, params] = useRoute("/product/:id");
  const product = products.find((p) => p.id === params?.id);

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { convertPrice, formatPrice } = useCurrency();

  if (!product) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-2xl tracking-space-noir text-white mb-4">
            PRODUCT NOT FOUND
          </h2>
          <Link href="/collections">
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
              data-testid="button-back-to-shop"
            >
              BACK TO SHOP
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (selectedSize && product.status === "available") {
      onAddToCart(product, selectedSize, quantity);
      setSelectedSize("");
      setQuantity(1);
    }
  };

  const images = product.images || [];
  const getImagePath = (image: string) => {
    return image.startsWith('/') ? image : `/attached_assets/generated_images/${image}`;
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/collections">
          <Button
            variant="ghost"
            className="text-white/60 hover:text-white mb-8"
            data-testid="button-back"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            BACK TO SHOP
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          <div className="space-y-4">
            <div className="relative aspect-square bg-card/30 rounded-lg overflow-hidden border border-white/10">
              <img
                src={images.length > 0 ? getImagePath(images[currentImageIndex]) : "/uploads/placeholder.png"}
                alt={product.name}
                className="w-full h-full object-cover product-glow"
                data-testid="img-product-main"
              />
              {images.length > 1 && (
                <>
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 border-white/20 text-white hover:bg-black/70"
                    onClick={handlePrevImage}
                    data-testid="button-prev-image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 border-white/20 text-white hover:bg-black/70"
                    onClick={handleNextImage}
                    data-testid="button-next-image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        className={`w-2 h-2 rounded-full transition-all ${
                          idx === currentImageIndex ? "bg-white w-6" : "bg-white/40"
                        }`}
                        onClick={() => setCurrentImageIndex(idx)}
                        data-testid={`button-image-dot-${idx}`}
                      />
                    ))}
                  </div>
                </>
              )}
              {product.status === "sold-out" && (
                <Badge className="absolute top-4 right-4 bg-red-900/80 text-white border-red-700">
                  SOLD OUT
                </Badge>
              )}
              {product.status === "coming-soon" && (
                <Badge className="absolute top-4 right-4 bg-white/10 text-white border-white/20">
                  COMING SOON
                </Badge>
              )}
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    className={`aspect-square rounded border overflow-hidden ${
                      idx === currentImageIndex ? "border-white" : "border-white/20"
                    }`}
                    onClick={() => setCurrentImageIndex(idx)}
                    data-testid={`button-thumbnail-${idx}`}
                  >
                    <img
                      src={getImagePath(img)}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h1
                className="font-heading text-3xl sm:text-4xl lg:text-5xl tracking-space-noir text-white mb-4"
                data-testid="text-product-name"
              >
                {product.name}
              </h1>
              <p
                className="text-3xl font-bold text-white mb-6"
                data-testid="text-product-price"
              >
                {formatPrice(convertPrice(parseFloat(product.price.toString())))}
              </p>
              <p className="text-white/70 leading-relaxed">
                {product.description}
              </p>
            </div>

            {product.status === "available" && (
              <>
                <div>
                  <label className="font-heading text-sm tracking-wide text-white mb-3 block">
                    SELECT SIZE
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <Button
                        key={size}
                        variant="outline"
                        className={`border-white/20 text-white hover:bg-white/10 ${
                          selectedSize === size ? "bg-white/10 border-white" : ""
                        }`}
                        onClick={() => setSelectedSize(size)}
                        data-testid={`button-size-${size}`}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-heading text-sm tracking-wide text-white mb-3 block">
                    QUANTITY
                  </label>
                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-white/20 text-white hover:bg-white/10"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      data-testid="button-decrease-quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span
                      className="w-16 text-center text-xl text-white"
                      data-testid="text-quantity"
                    >
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-white/20 text-white hover:bg-white/10"
                      onClick={() => setQuantity(quantity + 1)}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full bg-white text-black hover:bg-white/90 font-heading tracking-wide text-base"
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  data-testid="button-add-to-cart"
                >
                  {selectedSize ? "ADD TO CART" : "SELECT A SIZE"}
                </Button>
              </>
            )}

            {product.status === "sold-out" && (
              <div className="border border-red-900/50 rounded-lg p-6 text-center">
                <p className="text-white/60">
                  This item is currently sold out. Check back soon or explore similar items.
                </p>
              </div>
            )}

            {product.status === "coming-soon" && (
              <div className="border border-white/10 rounded-lg p-6 text-center">
                <p className="text-white/60">
                  This item is coming soon. Stay tuned for the release date.
                </p>
              </div>
            )}

            {product.details && (
              <Accordion type="single" collapsible className="border-t border-white/10">
                <AccordionItem value="details" className="border-white/10">
                  <AccordionTrigger className="font-heading text-sm tracking-wide text-white hover:text-white/80">
                    DETAILS
                  </AccordionTrigger>
                  <AccordionContent className="text-white/70">
                    <ul className="space-y-2">
                      {product.details.features?.map((feature: string, idx: number) => (
                        <li key={idx}>• {feature}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="care" className="border-white/10">
                  <AccordionTrigger className="font-heading text-sm tracking-wide text-white hover:text-white/80">
                    CARE INSTRUCTIONS
                  </AccordionTrigger>
                  <AccordionContent className="text-white/70">
                    {product.details.care}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="sizing" className="border-white/10">
                  <AccordionTrigger className="font-heading text-sm tracking-wide text-white hover:text-white/80">
                    SIZING
                  </AccordionTrigger>
                  <AccordionContent className="text-white/70">
                    {product.details.sizing}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            )}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl tracking-space-noir text-white mb-8">
              YOU MIGHT ALSO LIKE
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} onQuickAdd={onQuickAdd} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
