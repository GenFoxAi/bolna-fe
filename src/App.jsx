import React, { useState } from "react";

export default function App() {
  const [agentId, setAgentId] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("+91");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleCall = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    if (!agentId || !phoneNumber) {
      setStatus({ type: "error", message: "Please fill in both fields." });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5001/call", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          agent_id: agentId.trim(),
          recipient_phone_number: phoneNumber.trim(),
        }),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          message:
            "Call initiated successfully! Your phone should ring shortly.",
        });
      } else {
        const errorData = await response.json();
        setStatus({
          type: "error",
          message: errorData.detail || "Failed to initiate call.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Network error. Ensure your Bolna Docker server is running.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Casagrand Suncity
          </h1>
          <p className="text-gray-500 mt-2">AI Voice Agent Caller</p>
        </div>

        <form onSubmit={handleCall} className="space-y-6">
          {/* Agent ID Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Agent ID
            </label>
            <input
              type="text"
              value={agentId}
              onChange={(e) => setAgentId(e.target.value)}
              placeholder="e.g., 5d601942-bb7c..."
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />
          </div>

          {/* Phone Number Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recipient Phone Number
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+919876543210"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />
            <p className="text-xs text-gray-400 mt-1">
              Include country code (e.g., +91)
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-4 rounded-lg text-white font-semibold shadow-md transition-all ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 active:transform active:scale-95"
            }`}
          >
            {loading ? "Initiating Call..." : "Call Now 📞"}
          </button>
        </form>

        {/* Status Messages */}
        {status.message && (
          <div
            className={`mt-6 p-4 rounded-lg text-sm font-medium text-center ${
              status.type === "error"
                ? "bg-red-50 text-red-700"
                : "bg-green-50 text-green-700"
            }`}
          >
            {status.message}
          </div>
        )}
      </div>
    </div>
  );
}
