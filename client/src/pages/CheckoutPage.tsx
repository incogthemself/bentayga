import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CreditCard, Lock } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shippingFormSchema, type ShippingForm, type CartItem } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCurrency } from "@/lib/CurrencyContext";

interface CheckoutPageProps {
  cartItems: CartItem[];
}

export default function CheckoutPage({ cartItems }: CheckoutPageProps) {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shippingData, setShippingData] = useState<ShippingForm | null>(null);
  const { formatPrice } = useCurrency();

  const form = useForm<ShippingForm>({
    resolver: zodResolver(shippingFormSchema),
    defaultValues: {
      name: "",
      email: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
    },
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 10.0;
  const total = subtotal + shipping;

  const onShippingSubmit = (data: ShippingForm) => {
    setShippingData(data);
    setStep(2);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-2xl tracking-space-noir text-white mb-4">
            YOUR CART IS EMPTY
          </h2>
          <Button
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10"
            onClick={() => setLocation("/collections")}
            data-testid="button-shop-now"
          >
            SHOP NOW
          </Button>
        </div>
      </div>
    );
  }

  const getImagePath = (image: string) => {
    return `/attached_assets/generated_images/${image}`;
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <h1 className="font-heading text-3xl sm:text-4xl tracking-space-noir text-white mb-8">
          CHECKOUT
        </h1>

        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-heading text-sm ${
                    s <= step
                      ? "bg-white text-black"
                      : "bg-white/10 text-white/40 border border-white/20"
                  }`}
                  data-testid={`step-indicator-${s}`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-12 h-0.5 ${
                      s < step ? "bg-white" : "bg-white/20"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 1 && (
              <Card className="bg-card/30 border-white/10 p-6">
                <h2 className="font-heading text-xl tracking-wide text-white mb-6">
                  SHIPPING INFORMATION
                </h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onShippingSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Full Name</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              className="bg-white/5 border-white/20 text-white"
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Email</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="email"
                              className="bg-white/5 border-white/20 text-white"
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Address</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              className="bg-white/5 border-white/20 text-white"
                              data-testid="input-address"
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">City</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                className="bg-white/5 border-white/20 text-white"
                                data-testid="input-city"
                              />
                            </FormControl>
                            <FormMessage className="text-red-400" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">State</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                className="bg-white/5 border-white/20 text-white"
                                data-testid="input-state"
                              />
                            </FormControl>
                            <FormMessage className="text-red-400" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="zipCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">ZIP Code</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              className="bg-white/5 border-white/20 text-white"
                              data-testid="input-zipcode"
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full bg-white text-black hover:bg-white/90 font-heading tracking-wide"
                      data-testid="button-continue-shipping"
                    >
                      CONTINUE TO PAYMENT
                    </Button>
                  </form>
                </Form>
              </Card>
            )}

            {step === 2 && (
              <Card className="bg-card/30 border-white/10 p-6">
                <h2 className="font-heading text-xl tracking-wide text-white mb-6">
                  PAYMENT METHOD
                </h2>

                <Alert className="bg-yellow-900/20 border-yellow-700/50 mb-6">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-600/90">
                    Payment processing is currently inactive. This is a demo checkout flow.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4 mb-6">
                  <div className="border border-white/10 rounded-lg p-4 bg-white/5">
                    <div className="flex items-center gap-3 mb-3">
                      <CreditCard className="w-5 h-5 text-white" />
                      <span className="font-heading text-white">Credit / Debit Card</span>
                      <Badge className="ml-auto bg-red-900/50 text-red-300 border-red-700">
                        INACTIVE
                      </Badge>
                    </div>
                    <p className="text-sm text-white/60">
                      Stripe payment integration is not configured. In a live environment,
                      you would enter your card details here securely.
                    </p>
                  </div>

                  <div className="border border-white/10 rounded-lg p-4 opacity-50">
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-white" />
                      <span className="font-heading text-white">PayPal</span>
                      <Badge className="ml-auto bg-red-900/50 text-red-300 border-red-700">
                        INACTIVE
                      </Badge>
                    </div>
                  </div>

                  <div className="border border-white/10 rounded-lg p-4 opacity-50">
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-white" />
                      <span className="font-heading text-white">Apple Pay / Google Pay</span>
                      <Badge className="ml-auto bg-red-900/50 text-red-300 border-red-700">
                        INACTIVE
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1 border-white/20 text-white hover:bg-white/10"
                    data-testid="button-back-to-shipping"
                  >
                    BACK
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    className="flex-1 bg-white text-black hover:bg-white/90 font-heading tracking-wide"
                    data-testid="button-continue-payment"
                  >
                    CONTINUE
                  </Button>
                </div>
              </Card>
            )}

            {step === 3 && (
              <Card className="bg-card/30 border-white/10 p-6">
                <h2 className="font-heading text-xl tracking-wide text-white mb-6">
                  ORDER REVIEW
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="font-heading text-sm tracking-wide text-white mb-2">
                      SHIPPING TO
                    </h3>
                    <p className="text-white/70 text-sm">
                      {shippingData?.name}<br />
                      {shippingData?.address}<br />
                      {shippingData?.city}, {shippingData?.state} {shippingData?.zipCode}<br />
                      {shippingData?.email}
                    </p>
                  </div>

                  <Alert className="bg-blue-900/20 border-blue-700/50">
                    <AlertCircle className="h-4 w-4 text-blue-400" />
                    <AlertDescription className="text-blue-400/90">
                      This is a demonstration. No actual payment will be processed.
                    </AlertDescription>
                  </Alert>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="flex-1 border-white/20 text-white hover:bg-white/10"
                    data-testid="button-back-to-payment"
                  >
                    BACK
                  </Button>
                  <Button
                    onClick={() => setLocation("/collections")}
                    className="flex-1 bg-white text-black hover:bg-white/90 font-heading tracking-wide"
                    data-testid="button-place-order"
                  >
                    COMPLETE ORDER (DEMO)
                  </Button>
                </div>
              </Card>
            )}
          </div>

          <div>
            <Card className="bg-card/30 border-white/10 p-6 sticky top-24">
              <h2 className="font-heading text-lg tracking-wide text-white mb-6">
                ORDER SUMMARY
              </h2>

              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-3"
                    data-testid={`summary-item-${item.productId}`}
                  >
                    <div className="w-16 h-16 bg-card rounded-md overflow-hidden border border-white/10 flex-shrink-0">
                      <img
                        src={getImagePath(item.image)}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">{item.name}</p>
                      <p className="text-xs text-white/60">
                        Size: {item.size} • Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-semibold text-white mt-1">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 space-y-3">
                <div className="flex justify-between text-white/70">
                  <span>Subtotal</span>
                  <span data-testid="text-summary-subtotal">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Shipping</span>
                  <span data-testid="text-summary-shipping">{formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-white text-lg font-bold border-t border-white/10 pt-3">
                  <span>Total</span>
                  <span data-testid="text-summary-total">{formatPrice(total)}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
