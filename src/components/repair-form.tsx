"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function RepairForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      tvType: formData.get("tvType"),
      problem: formData.get("problem"),
    };

    try {
      const res = await fetch("/api/send-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Something went wrong");
      }

      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-2xl w-full max-w-md mx-auto text-left">
      <h3 className="text-2xl font-bold text-white mb-4">Request a Repair</h3>
      
      {success && (
        <div className="bg-green-500/20 text-green-200 p-3 rounded-lg mb-4 text-sm border border-green-500/50">
          Request sent! We will contact you shortly.
        </div>
      )}
      
      {error && (
        <div className="bg-red-500/20 text-red-200 p-3 rounded-lg mb-4 text-sm border border-red-500/50">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-1">Name</label>
          <input required type="text" id="name" name="name" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-400" placeholder="Your name" />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-200 mb-1">Mobile Number</label>
          <input required type="tel" id="phone" name="phone" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-400" placeholder="Your mobile number" />
        </div>
        
        <div>
          <label htmlFor="tvType" className="block text-sm font-medium text-gray-200 mb-1">TV Type</label>
          <select required defaultValue="" id="tvType" name="tvType" className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary [&>option]:bg-zinc-800">
            <option value="" disabled>Select TV type</option>
            <option value="plasma tv">Plasma TV</option>
            <option value="oled tv">OLED TV</option>
            <option value="curved tv">Curved TV</option>
            <option value="led tv">LED TV</option>
            <option value="lcd tv">LCD TV</option>
            <option value="smart tv(led)">Smart TV (LED)</option>
          </select>
        </div>
        
        <div>
          <label htmlFor="problem" className="block text-sm font-medium text-gray-200 mb-1">TV Problem</label>
          <textarea required id="problem" name="problem" rows={3} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-400" placeholder="Describe the issue..."></textarea>
        </div>
        
        <Button type="submit" className="w-full text-lg h-12 mt-2" disabled={loading}>
          {loading ? "Sending..." : "Submit Request"}
        </Button>
      </form>
    </div>
  );
}
