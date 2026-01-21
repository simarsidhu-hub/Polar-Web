import mapImage from "@assets/generated_images/stylized_minimalist_map_of_winnipeg.png";

export function ServiceArea() {
  const areas = [
    "Downtown Winnipeg", "St. Boniface", "St. Vital", 
    "Transcona", "North End", "Fort Garry", 
    "Tuxedo", "River Heights", "St. James", 
    "East Kildonan", "West Kildonan", "Garden City"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative rounded-3xl overflow-hidden border border-gray-100 shadow-2xl group cursor-pointer">
            <div className="w-full h-full overflow-hidden bg-slate-200">
              <img 
                src={mapImage} 
                alt="Winnipeg Service Area Map" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" 
              />
            </div>
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-gray-100 group-hover:border-secondary transition-all duration-300 group-hover:translate-y-[-4px]">
              <p className="font-bold text-primary flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                Live Network Status: Active
              </p>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Where We Deliver</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mt-2 mb-6">Proudly Serving Winnipeg & Surrounding Areas</h2>
            <p className="text-gray-500 text-lg mb-8">
              From the heart of downtown to the expanding perimeter, our fleet covers every corner of the city with precision and speed.
            </p>

            <div className="grid grid-cols-2 gap-y-4 gap-x-8">
              {areas.map((area, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  {area}
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-slate-50 rounded-xl border border-gray-100">
              <p className="text-sm text-gray-500 italic">
                *Extended service available for surrounding rural municipalities upon request. Contact us for custom route planning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
