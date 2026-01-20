import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Services } from "@/components/home/Services";
import { TrackingUI } from "@/components/home/TrackingUI";
import { QuoteForm } from "@/components/home/QuoteForm";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServiceArea } from "@/components/home/ServiceArea";
import { BusinessSolutions } from "@/components/home/BusinessSolutions";
import { Careers } from "@/components/home/Careers";
import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

// Inline simple metrics component for speed
function Metrics() {
  const stats = [
    { value: "98%", label: "On-Time Delivery" },
    { value: "15k+", label: "Packages Delivered" },
    { value: "24/7", label: "Customer Support" },
    { value: "100%", label: "Coverage Insured" },
  ];

  return (
    <div className="py-16 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-display">{stat.value}</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Inline Testimonials
function Testimonials() {
  const reviews = [
    { text: "Polar Logistics has completely transformed our local delivery capabilities. Fast, professional, and reliable.", author: "Sarah Jenkins", role: "Manager, Boutique Florist" },
    { text: "The real-time tracking is a game changer for our customers. We've seen a 40% drop in 'where is my order' calls.", author: "Mike Ross", role: "Ops Director, TechParts" },
    { text: "Drivers are always courteous and on time. Best logistics partner in Winnipeg hands down.", author: "Amanda Lee", role: "Owner, Lee's Catering" }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-display font-bold text-center mb-16 text-primary">Trusted by Winnipeg Businesses</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <Card key={i} className="bg-white border-gray-100 shadow-sm">
              <CardContent className="p-8 flex flex-col h-full">
                <div className="mb-6 text-secondary">
                  {[1,2,3,4,5].map(s => <span key={s}>★</span>)}
                </div>
                <p className="text-gray-600 mb-6 italic flex-grow">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-primary">{review.author}</p>
                    <p className="text-xs text-gray-500">{review.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustStrip />
      <Services />
      <Metrics />
      <BusinessSolutions />
      <HowItWorks />
      <TrackingUI />
      <ServiceArea />
      <Careers />
      <QuoteForm />
      <Testimonials />
      <Footer />
    </div>
  );
}
