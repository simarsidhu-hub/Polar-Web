import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, MapPin, CheckCircle, Truck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function TrackingUI() {
  const [trackingId, setTrackingId] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;

    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      setResult({
        id: trackingId,
        status: "In Transit",
        estimatedDelivery: "Today, 4:30 PM",
        steps: [
          { status: "Order Received", time: "09:00 AM", completed: true, location: "Online" },
          { status: "Picked Up", time: "10:30 AM", completed: true, location: "Warehouse A" },
          { status: "Out for Delivery", time: "01:15 PM", completed: true, location: "Winnipeg, MB" },
          { status: "Delivered", time: "Expected 4:30 PM", completed: false, location: "Recipient" },
        ]
      });
    }, 1500);
  };

  return (
    <section id="tracking" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Track Your Shipment</h2>
            <p className="text-gray-500">Enter your tracking ID to get real-time status updates on your delivery.</p>
          </div>

          <Card className="border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="p-8 md:p-12 bg-white">
                <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4 mb-8">
                  <div className="relative flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input 
                      placeholder="Enter Tracking ID (e.g. PL-884291)" 
                      className="pl-12 h-14 text-lg bg-gray-50 border-gray-200 focus:ring-secondary focus:border-secondary transition-all"
                      value={trackingId}
                      onChange={(e) => setTrackingId(e.target.value)}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isSearching}
                    className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-white"
                  >
                    {isSearching ? "Locating..." : "Track Package"}
                  </Button>
                </form>

                <AnimatePresence>
                  {result && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-gray-100 pt-8"
                    >
                      <div className="flex flex-wrap justify-between items-end mb-8 gap-4">
                        <div>
                          <p className="text-sm text-gray-400 uppercase tracking-wide">Tracking ID</p>
                          <p className="text-2xl font-bold font-mono text-primary">{result.id}</p>
                        </div>
                        <div className="text-right">
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-bold text-sm">
                            <Truck className="h-4 w-4" /> {result.status}
                          </div>
                          <p className="text-sm text-gray-500 mt-2">Est. Delivery: {result.estimatedDelivery}</p>
                        </div>
                      </div>

                      <div className="relative">
                        {/* Connecting Line */}
                        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-gray-100 md:left-0 md:right-0 md:top-[19px] md:h-0.5 md:w-full md:bottom-auto" />
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                          {result.steps.map((step: any, i: number) => (
                            <div key={i} className="flex md:flex-col items-start md:items-center gap-4 md:gap-4 relative z-10">
                              <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-4 
                                ${step.completed ? 'bg-secondary border-white shadow-lg text-white' : 'bg-white border-gray-200 text-gray-300'}
                              `}>
                                {step.completed ? <CheckCircle className="h-5 w-5" /> : <div className="h-3 w-3 bg-gray-300 rounded-full" />}
                              </div>
                              <div className="md:text-center pt-1 md:pt-0">
                                <p className={`font-bold ${step.completed ? 'text-primary' : 'text-gray-400'}`}>{step.status}</p>
                                <p className="text-sm text-gray-500">{step.time}</p>
                                <p className="text-xs text-gray-400 mt-1">{step.location}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
