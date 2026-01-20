import { ShieldCheck, Clock, CheckCircle, MapPin } from "lucide-react";

export function TrustStrip() {
  const badges = [
    { icon: ShieldCheck, text: "Insured Deliveries" },
    { icon: Clock, text: "Real-time Tracking" },
    { icon: CheckCircle, text: "Proof of Delivery" },
    { icon: MapPin, text: "Local Experts" },
  ];

  return (
    <div className="bg-primary py-12 border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center justify-center gap-3 text-center md:text-left opacity-80 hover:opacity-100 transition-opacity">
              <div className="p-3 bg-white/5 rounded-full text-secondary">
                <badge.icon className="h-6 w-6" />
              </div>
              <span className="text-white font-medium text-lg">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
