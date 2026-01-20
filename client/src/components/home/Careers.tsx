import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export function Careers() {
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
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Application Submitted!"); }}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Full Name</label>
                      <Input placeholder="Jane Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Phone</label>
                      <Input placeholder="(204) ..." />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Vehicle Type</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Vehicle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sedan">Sedan / SUV</SelectItem>
                        <SelectItem value="van">Cargo Van</SelectItem>
                        <SelectItem value="cube">Cube Truck</SelectItem>
                        <SelectItem value="bike">Bicycle (Downtown Only)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Availability</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="When can you start?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediately</SelectItem>
                        <SelectItem value="week">Within 1 week</SelectItem>
                        <SelectItem value="month">Within 1 month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90 text-white mt-2">
                    Submit Application
                  </Button>
                </form>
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
