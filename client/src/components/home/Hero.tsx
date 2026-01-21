import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Box } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_icy_blue_corporate_geometric_background.png";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Abstract Logistics Background" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            y: [0, 30, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary font-medium text-sm mb-6 border border-secondary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            Winnipeg's Leading Last-Mile Partner
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Delivery at the Speed of <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-600">Business.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
            Reliable, same-day logistics solutions designed for modern businesses. From scheduled routes to on-demand courier services.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#quote" className="contents">
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20 transition-transform hover:-translate-y-1">
                Request a Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="#tracking" className="contents">
              <Button size="lg" variant="outline" className="w-full border-2 border-primary/10 hover:bg-white hover:border-secondary text-primary rounded-full px-8 h-14 text-base bg-white/50 backdrop-blur-sm transition-all hover:-translate-y-1">
                <Box className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> Track Package
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-400 to-transparent" />
      </motion.div>
    </section>
  );
}
