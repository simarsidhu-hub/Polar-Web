import { motion } from "framer-motion";
import { Package, Truck, ClipboardCheck, UserCheck } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: ClipboardCheck,
      title: "Book",
      desc: "Request a delivery instantly online or via phone."
    },
    {
      icon: Package,
      title: "Pickup",
      desc: "Our driver arrives at your location to collect the item."
    },
    {
      icon: Truck,
      title: "Deliver",
      desc: "Real-time tracking as your package moves across the city."
    },
    {
      icon: UserCheck,
      title: "Done",
      desc: "Instant proof of delivery and confirmation notification."
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-secondary/10 rounded-[100%] blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold tracking-wider uppercase text-sm">Process</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">Simple, Transparent Delivery</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-white/10 z-0" />

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center mb-6 shadow-xl relative transition-all duration-300 group-hover:scale-110 group-hover:bg-slate-700">
                <div className="absolute inset-0 bg-secondary/20 rounded-full scale-0 group-hover:scale-110 transition-transform duration-300" />
                <step.icon className="h-10 w-10 text-secondary relative z-10 group-hover:rotate-12 transition-transform" />
              </div>
              <h3 className="text-xl font-bold font-display mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
