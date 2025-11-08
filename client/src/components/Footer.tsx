import { Instagram, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema, type Newsletter } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

export default function Footer() {
  const { toast } = useToast();
  
  const form = useForm<Newsletter>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: Newsletter) => {
    toast({
      title: "SUBSCRIBED",
      description: "Thank you for joining our community.",
    });
    form.reset();
  };

  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-sm mt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-heading text-xl tracking-space-noir text-white mb-4">
              3LEGANCE
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Premium streetwear for those who dare to stand out in the void.
              Limited editions, maximum impact.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-wide text-white mb-4">
              QUICK LINKS
            </h4>
            <ul className="space-y-2">
              {["Shop", "About", "Contact", "Shipping", "Returns"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-wide text-white mb-4">
              NEWSLETTER
            </h4>
            <p className="text-white/60 text-sm mb-4">
              Subscribe for exclusive drops and updates.
            </p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="Your email"
                          className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                          data-testid="input-newsletter-email"
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                  data-testid="button-newsletter-submit"
                >
                  JOIN
                </Button>
              </form>
            </Form>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-wide text-white mb-4">
              FOLLOW US
            </h4>
            <div className="flex gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="border border-white/20 rounded-full hover:bg-white/10"
                data-testid="button-social-instagram"
              >
                <Instagram className="w-4 h-4 text-white" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="border border-white/20 rounded-full hover:bg-white/10"
                data-testid="button-social-twitter"
              >
                <Twitter className="w-4 h-4 text-white" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="border border-white/20 rounded-full hover:bg-white/10"
                data-testid="button-social-facebook"
              >
                <Facebook className="w-4 h-4 text-white" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-white/40 text-sm">
            © 2025 3legance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
