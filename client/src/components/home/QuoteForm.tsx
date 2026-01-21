import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  pickupAddress: z.string().min(5, "Pickup address is required"),
  dropoffAddress: z.string().min(5, "Drop-off address is required"),
  packageSize: z.string().min(1, "Please select a size"),
  notes: z.string().optional(),
});

export function QuoteForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      pickupAddress: "",
      dropoffAddress: "",
      packageSize: "",
      notes: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const templateParams = {
        to_email: "simarsidhu0008@gmail.com",
        name: values.name,
        email: values.email,
        phone: values.phone,
        pickup: values.pickupAddress,
        dropoff: values.dropoffAddress,
        package: values.packageSize,
        notes: values.notes || "No notes provided",
        // Adding specific aliases used in QuoteRequest
        full_name: values.name,
        customer_email: values.email,
        pickup_address: values.pickupAddress,
        dropoff_address: values.dropoffAddress,
        package_size: values.packageSize
      };

      await emailjs.send(
        "service_ed486xs",
        "template_6yj8cnj",
        templateParams,
        "zvtktkr5N-32MQVQg"
      );

      toast({
        title: "Quote Requested Successfully",
        description: "Your request has been sent via EmailJS. We'll contact you shortly.",
        duration: 5000,
      });
      form.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error sending your request. Please try again later.",
        duration: 5000,
      });
    }
  }

  return (
    <section id="quote" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Get Started</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6">Ready to Ship? <br/>Get a Free Quote.</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-lg">
              Experience the Polar Logistics difference. Fill out the form and we'll get back to you within 30 minutes during business hours. For direct inquiries, email us at simarsidhu0008@gmail.com.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xl">1</div>
                <div>
                  <h4 className="font-bold text-lg">Instant Estimates</h4>
                  <p className="text-gray-400 text-sm">Transparent pricing with no hidden fees.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xl">2</div>
                <div>
                  <h4 className="font-bold text-lg">Secure Handling</h4>
                  <p className="text-gray-400 text-sm">Your items are insured and handled with care.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xl">3</div>
                <div>
                  <h4 className="font-bold text-lg">Fast Dispatch</h4>
                  <p className="text-gray-400 text-sm">Drivers are ready to roll as soon as you book.</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="bg-white text-gray-900 border-0 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold font-display text-primary">Request a Quote</CardTitle>
              <CardDescription>Tell us about your shipment needs.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="(204) 000-0000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@company.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="pickupAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pickup Address</FormLabel>
                          <FormControl>
                            <Input placeholder="123 Start St" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="dropoffAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Drop-off Address</FormLabel>
                          <FormControl>
                            <Input placeholder="456 End Ave" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="packageSize"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Package Size</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a size" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="small">Small Envelope/Packet</SelectItem>
                            <SelectItem value="medium">Medium Box (Shoebox size)</SelectItem>
                            <SelectItem value="large">Large Box (Moving box size)</SelectItem>
                            <SelectItem value="freight">Pallet / Freight</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Fragile, requires signature, etc." className="resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 text-lg bg-secondary hover:bg-secondary/90 text-white font-bold">
                    Submit Request
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
