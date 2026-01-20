import { motion } from "framer-motion";
import { Truck, Clock, Calendar, RefreshCcw, Map, Package, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Services() {
  const services = [
    {
      icon: Clock,
      title: "Same-Day Delivery",
      desc: "Lightning fast local delivery within Winnipeg for urgent packages and documents."
    },
    {
      icon: Truck,
      title: "Next-Day Delivery",
      desc: "Reliable and cost-effective scheduled delivery for less time-critical shipments."
    },
    {
      icon: Calendar,
      title: "Business Pickups",
      desc: "Scheduled daily or weekly pickups for high-volume business logistics."
    },
    {
      icon: RefreshCcw,
      title: "Reverse Logistics",
      desc: "Seamless returns management to keep your inventory flowing efficiently."
    },
    {
      icon: Map,
      title: "Multi-Stop Routes",
      desc: "Optimized routing for efficient distribution to multiple locations."
    },
    {
      icon: Package,
      title: "Small Parcel",
      desc: "Specialized handling for envelopes, small boxes, and sensitive documents."
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-bold tracking-wider uppercase text-sm">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mt-2 mb-4">Logistics Solutions for Every Need</h2>
          <p className="text-gray-500 text-lg">We adapt to your business requirements with a comprehensive suite of last-mile delivery services.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full group hover:shadow-xl transition-all duration-300 border-gray-100 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <service.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3 font-display">{service.title}</h3>
                  <p className="text-gray-500 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <a href="#" className="inline-flex items-center text-secondary font-medium hover:text-primary transition-colors">
                    Learn more <ArrowRight className="h-4 w-4 ml-1" />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
