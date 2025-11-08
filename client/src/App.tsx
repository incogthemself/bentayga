import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { CurrencyProvider } from "@/lib/CurrencyContext";

import Starfield from "@/components/Starfield";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import HomePage from "@/pages/HomePage";
import CollectionsPage from "@/pages/CollectionsPage";
import ProductDetailPage from "@/pages/ProductDetailPage";
import CheckoutPage from "@/pages/CheckoutPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import AdminPage from "@/pages/AdminPage";
import NotFound from "@/pages/not-found";
import { Button } from "@/components/ui/button";

import type { Product, CartItem } from "@shared/schema";

function Router() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { toast } = useToast();

  const { data: products = [], isLoading, isError, refetch } = useQuery<(Product & { details?: any })[]>({
    queryKey: ['/api/products'],
  });

  useEffect(() => {
    const savedCart = localStorage.getItem("noir-space-cart");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart from localStorage", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("noir-space-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const featuredProducts = products.slice(0, 4);

  const addToCart = (product: Product, size: string, quantity: number) => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) => item.productId === product.id && item.size === size
      );

      if (existingItem) {
        return prev.map((item) =>
          item.productId === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: parseFloat(product.price.toString()),
          image: product.images[0],
          size,
          quantity,
        },
      ];
    });

    toast({
      title: "ADDED TO CART",
      description: `${product.name} - Size ${size}`,
    });
    setIsCartOpen(true);
  };

  const quickAdd = (product: Product) => {
    if (product.status !== "available" || product.sizes.length === 0) return;
    
    const defaultSize = product.sizes[0];
    addToCart(product, defaultSize, 1);
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size)
      )
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (isLoading) {
    return (
      <>
        <Starfield />
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin w-12 h-12 border-4 border-white border-t-transparent rounded-full" aria-label="Loading" />
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <Starfield />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-heading text-2xl tracking-space-noir text-white mb-4">
              FAILED TO LOAD PRODUCTS
            </h2>
            <p className="text-white/60 mb-6">
              We couldn't load the product catalog. Please try again.
            </p>
            <Button
              onClick={() => refetch()}
              className="bg-white text-black hover:bg-white/90 font-heading tracking-wide"
              data-testid="button-retry-products"
            >
              RETRY
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Starfield />
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
      
      <main className="relative z-10">
        <Switch>
          <Route path="/">
            <HomePage featuredProducts={featuredProducts} onQuickAdd={quickAdd} />
          </Route>
          <Route path="/collections">
            <CollectionsPage products={products} onQuickAdd={quickAdd} />
          </Route>
          <Route path="/product/:id">
            <ProductDetailPage
              products={products}
              onAddToCart={addToCart}
              onQuickAdd={quickAdd}
            />
          </Route>
          <Route path="/checkout">
            <CheckoutPage cartItems={cartItems} />
          </Route>
          <Route path="/about">
            <AboutPage />
          </Route>
          <Route path="/contact">
            <ContactPage />
          </Route>
          <Route path="/admin">
            <AdminPage />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CurrencyProvider>
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </CurrencyProvider>
    </QueryClientProvider>
  );
}

export default App;
