import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Briefcase } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const driverFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  vehicleType: z.string().min(1, "Please select a vehicle type"),
  availability: z.string().min(1, "Please select your availability"),
});

export function Careers() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof driverFormSchema>>({
    resolver: zodResolver(driverFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      vehicleType: "",
      availability: "",
    },
  });

  async function onSubmit(values: z.infer<typeof driverFormSchema>) {
    try {
      const templateParams = {
        to_email: "simarsidhu0008@gmail.com",
        name: values.name,
        phone: values.phone,
        vehicle_type: values.vehicleType,
        availability: values.availability,
        form_type: "Driver Application",
        // Adding aliases
        full_name: values.name,
        package_size: values.vehicleType, // using as a generic "type" field
      };

      await emailjs.send(
        "service_ed486xs",
        "template_6yj8cnj",
        templateParams,
        "zvtktkr5N-32MQVQg"
      );

      toast({
        title: "Application Submitted",
        description: "Thank you! We have received your driver application.",
      });
      form.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Could not send application. Please try again.",
      });
    }
  }

  return (
    <section id="careers" className="py-24 bg-slate-50 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="h-2 bg-secondary w-full" />
              <CardContent className="p-8 bg-white">
                <h3 className="text-2xl font-bold font-display text-primary mb-6 flex items-center gap-2">
                  <Briefcase className="h-6 w-6 text-secondary" />
                  Driver Application
                </h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Jane Doe" {...field} />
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
                              <Input placeholder="(204) ..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="vehicleType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Vehicle Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select Vehicle" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="sedan">Sedan / SUV</SelectItem>
                              <SelectItem value="van">Cargo Van</SelectItem>
                              <SelectItem value="cube">Cube Truck</SelectItem>
                              <SelectItem value="bike">Bicycle (Downtown Only)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="availability"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Availability</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="When can you start?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="immediate">Immediately</SelectItem>
                              <SelectItem value="week">Within 1 week</SelectItem>
                              <SelectItem value="month">Within 1 month</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white mt-2">
                      Submit Application
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div className="order-1 md:order-2">
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Join the Fleet</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mt-2 mb-6">Drive for Polar</h2>
            <p className="text-gray-500 text-lg mb-8">
              Become a partner in Winnipeg's fastest-growing logistics network. We offer competitive rates, flexible schedules, and guaranteed route volume.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-4xl font-bold text-secondary font-display">1</div>
                <div>
                  <h4 className="text-xl font-bold text-primary">Be Your Own Boss</h4>
                  <p className="text-gray-500">Choose shifts that work for your life. Full-time or part-time opportunities available.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-4xl font-bold text-secondary font-display">2</div>
                <div>
                  <h4 className="text-xl font-bold text-primary">Weekly Payouts</h4>
                  <p className="text-gray-500">Direct deposit every Friday. No waiting for end-of-month checks.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-4xl font-bold text-secondary font-display">3</div>
                <div>
                  <h4 className="text-xl font-bold text-primary">Tech-First Dispatch</h4>
                  <p className="text-gray-500">Our app handles the routing so you can focus on driving.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
