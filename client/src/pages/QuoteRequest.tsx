import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";

export default function QuotePage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    emailjs.init("zvtktkr5N-32MQVQg");
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const templateParams = {
      full_name: data.full_name,
      phone: data.phone,
      customer_email: data.customer_email,
      pickup_address: data.pickup_address,
      dropoff_address: data.dropoff_address,
      package_size: data.package_size,
      notes: data.notes || "No additional notes",
      to_email: "simarsidhu0008@gmail.com",
      // Adding common aliases for template tags
      name: data.full_name,
      email: data.customer_email,
      pickup: data.pickup_address,
      dropoff: data.dropoff_address,
      package: data.package_size
    };

    try {
      // 1. Send Internal Notification
      await emailjs.send(
        "service_ed486xs",
        "template_6yj8cnj",
        templateParams
      );

      // 2. Send Customer Auto-reply
      await emailjs.send(
        "service_ed486xs",
        "template_qa0yqin",
        templateParams
      );

      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error("EmailJS Error:", err);
      setError("Failed to send request. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
             <div className="bg-primary p-3 rounded-lg">
                <span className="text-white font-display font-bold text-2xl tracking-tighter">POLAR</span>
             </div>
          </div>
          <h1 className="text-4xl font-display font-bold text-primary mb-2">Request a Quote</h1>
          <p className="text-slate-600">Winnipeg's Premier Last-Mile Delivery Partner</p>
        </div>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200">
          <div className="h-2 bg-secondary w-full"></div>
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="full_name">Full Name</label>
                <input
                  required
                  name="full_name"
                  id="full_name"
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="phone">Phone Number</label>
                <input
                  required
                  name="phone"
                  id="phone"
                  type="tel"
                  placeholder="(204) 123-4567"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="customer_email">Email Address</label>
              <input
                required
                name="customer_email"
                id="customer_email"
                type="email"
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="pickup_address">Pickup Address</label>
                <input
                  required
                  name="pickup_address"
                  id="pickup_address"
                  type="text"
                  placeholder="123 Origin St, Winnipeg"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="dropoff_address">Drop-off Address</label>
                <input
                  required
                  name="dropoff_address"
                  id="dropoff_address"
                  type="text"
                  placeholder="456 Destination Ave, Winnipeg"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="package_size">Package Size</label>
              <select
                required
                name="package_size"
                id="package_size"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all bg-white"
              >
                <option value="">Select a size</option>
                <option value="Small">Small (Envelope/Packet)</option>
                <option value="Medium">Medium (Shoebox size)</option>
                <option value="Large">Large (Moving box size)</option>
                <option value="XL">XL / Multiple Boxes</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="notes">Additional Notes (Optional)</label>
              <textarea
                name="notes"
                id="notes"
                rows={4}
                placeholder="Fragile items, specific delivery times, etc."
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all resize-none"
              ></textarea>
            </div>

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                Your quote request has been sent successfully! Check your email for confirmation.
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-lg font-bold text-white transition-all ${
                loading 
                  ? 'bg-slate-400 cursor-not-allowed' 
                  : 'bg-secondary hover:bg-secondary/90 shadow-lg hover:shadow-xl active:scale-[0.98]'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending Request...
                </span>
              ) : "Get My Free Quote"}
            </button>
          </form>
        </div>
        
        <p className="text-center text-slate-500 mt-8 text-sm">
          &copy; 2025 Polar Logistics. All rights reserved.
        </p>
      </div>
    </div>
  );
}
