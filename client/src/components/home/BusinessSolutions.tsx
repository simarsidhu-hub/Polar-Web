import { Button } from "@/components/ui/button";
import { CheckCircle2, TrendingUp, CreditCard, Truck } from "lucide-react";

export function BusinessSolutions() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Scale With Us",
      desc: "Flexible volume handling that grows with your business spikes."
    },
    {
      icon: CreditCard,
      title: "Simplified Invoicing",
      desc: "Consolidated monthly billing and net-30 terms for approved accounts."
    },
    {
      icon: Truck,
      title: "Dedicated Fleet",
      desc: "Get the benefits of a private fleet without the overhead costs."
    }
  ];

  return (
    <section id="business" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">For Business</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mt-2 mb-6">Logistics That Drives Growth</h2>
            <p className="text-gray-500 text-lg mb-8">
              Small businesses and enterprises rely on Polar Logistics to be the face of their brand at the customer's doorstep. We offer tailored solutions for e-commerce, retail, and professional services.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Priority dispatch for business accounts",
                "API integration for automatic booking",
                "Volume discounts starting at 50 shipments/mo",
                "Dedicated account manager"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  {item}
                </li>
              ))}
            </ul>

            <Button className="bg-primary text-white rounded-full px-8 h-12">
              Explore Business Accounts
            </Button>
          </div>

          <div className="grid gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-4 p-6 rounded-2xl border border-gray-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="bg-white p-3 rounded-xl shadow-sm text-primary">
                  <b.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary mb-1">{b.title}</h3>
                  <p className="text-sm text-gray-500">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
