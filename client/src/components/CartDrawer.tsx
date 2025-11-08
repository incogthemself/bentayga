import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Minus, Plus, X } from "lucide-react";
import { Link } from "wouter";
import type { CartItem } from "@shared/schema";
import { useCurrency } from "@/lib/CurrencyContext";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, size: string, quantity: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const { formatPrice } = useCurrency();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getImagePath = (image: string) => {
    return `/attached_assets/generated_images/${image}`;
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg bg-black border-white/10 text-white"
      >
        <SheetHeader className="border-b border-white/10 pb-4">
          <SheetTitle className="font-heading text-xl tracking-space-noir text-white">
            YOUR CART
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <p className="text-white/60 mb-4">Your cart is empty</p>
                <Button
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={onClose}
                  data-testid="button-continue-shopping"
                >
                  CONTINUE SHOPPING
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto py-6 space-y-6">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-4"
                    data-testid={`cart-item-${item.productId}-${item.size}`}
                  >
                    <div className="w-24 h-24 bg-card/30 rounded-md overflow-hidden border border-white/10 flex-shrink-0">
                      <img
                        src={getImagePath(item.image)}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2 mb-2">
                        <h4
                          className="font-heading text-sm tracking-wide text-white truncate"
                          data-testid={`text-cart-item-name-${item.productId}`}
                        >
                          {item.name}
                        </h4>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-white/60 hover:text-white flex-shrink-0"
                          onClick={() => onRemoveItem(item.productId, item.size)}
                          data-testid={`button-remove-${item.productId}-${item.size}`}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <p className="text-sm text-white/60 mb-2">Size: {item.size}</p>
                      <p
                        className="text-sm font-semibold text-white mb-3"
                        data-testid={`text-cart-item-price-${item.productId}`}
                      >
                        {formatPrice(item.price)}
                      </p>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 border-white/20 text-white hover:bg-white/10"
                          onClick={() =>
                            onUpdateQuantity(
                              item.productId,
                              item.size,
                              Math.max(1, item.quantity - 1)
                            )
                          }
                          data-testid={`button-decrease-${item.productId}-${item.size}`}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span
                          className="w-12 text-center text-white"
                          data-testid={`text-quantity-${item.productId}-${item.size}`}
                        >
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 border-white/20 text-white hover:bg-white/10"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          data-testid={`button-increase-${item.productId}-${item.size}`}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 pb-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-heading text-sm tracking-wide text-white">
                    SUBTOTAL
                  </span>
                  <span
                    className="text-xl font-bold text-white"
                    data-testid="text-cart-subtotal"
                  >
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <Link href="/checkout" onClick={onClose}>
                  <Button
                    className="w-full bg-white text-black hover:bg-white/90 font-heading tracking-wide"
                    data-testid="button-checkout"
                  >
                    CHECKOUT
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10"
                  onClick={onClose}
                  data-testid="button-continue-shopping-bottom"
                >
                  CONTINUE SHOPPING
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
