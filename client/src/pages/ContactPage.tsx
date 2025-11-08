import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, MapPin, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactForm } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const { toast } = useToast();
  
  const form = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactForm) => {
    toast({
      title: "MESSAGE SENT",
      description: "We'll get back to you within 24-48 hours.",
    });
    form.reset();
  };

  const faqs = [
    {
      question: "How long does shipping take?",
      answer:
        "Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available at checkout. International orders may take 10-14 days depending on customs.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 30-day return policy for unworn, unwashed items with original tags. Items must be in original packaging. Contact us to initiate a return.",
    },
    {
      question: "Are items true to size?",
      answer:
        "Most of our pieces have an oversized fit. Check the sizing guide on each product page for specific measurements. When in doubt, size down for a more fitted look.",
    },
    {
      question: "When will sold-out items restock?",
      answer:
        "Our pieces are limited edition and most will not restock. However, we occasionally do special re-releases. Join our newsletter to be notified of any restocks.",
    },
    {
      question: "Do you ship internationally?",
      answer:
        "Yes, we ship worldwide. Shipping costs and delivery times vary by location. International customers are responsible for any customs duties or taxes.",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl sm:text-5xl tracking-space-noir text-white mb-4">
            GET IN TOUCH
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Have a question or feedback? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2">
            <Card className="bg-card/30 border-white/10 p-6 sm:p-8">
              <h2 className="font-heading text-xl tracking-wide text-white mb-6">
                SEND US A MESSAGE
              </h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Name</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              className="bg-white/5 border-white/20 text-white"
                              data-testid="input-contact-name"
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
                              data-testid="input-contact-email"
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Subject</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            className="bg-white/5 border-white/20 text-white"
                            data-testid="input-contact-subject"
                          />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Message</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            rows={6}
                            className="bg-white/5 border-white/20 text-white"
                            data-testid="input-contact-message"
                          />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-white text-black hover:bg-white/90 font-heading tracking-wide"
                    data-testid="button-send-message"
                  >
                    SEND MESSAGE
                  </Button>
                </form>
              </Form>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-card/30 border-white/10 p-6">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Mail className="w-5 h-5 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading text-sm tracking-wide text-white mb-1">
                      EMAIL
                    </h3>
                    <p className="text-sm text-white/70">support@noirspace.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading text-sm tracking-wide text-white mb-1">
                      LOCATION
                    </h3>
                    <p className="text-sm text-white/70">
                      Los Angeles, CA
                      <br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading text-sm tracking-wide text-white mb-1">
                      HOURS
                    </h3>
                    <p className="text-sm text-white/70">
                      Mon-Fri: 9am - 6pm PST
                      <br />
                      Sat-Sun: Closed
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-2xl sm:text-3xl tracking-space-noir text-white mb-8 text-center">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <Card className="bg-card/30 border-white/10 p-6">
            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-white/10"
                >
                  <AccordionTrigger className="font-heading text-sm tracking-wide text-white hover:text-white/80 text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-white/70">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>
      </div>
    </div>
  );
}
