"use client";

import { useState } from "react";

export default function PhoneLoginForm({
  onBack,
}: {
  onBack: () => void;
}) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  /*
   * ============================================================
   * SEND OTP
   * ============================================================
   *
   * Phone OTP is temporarily disabled.
   *
   * Firebase Phone Authentication will be enabled later
   * when FitVIQ is ready for production.
   */

  const handleSendOTP = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const cleanedPhone = phone.replace(/\D/g, "");

    // Validate phone number
    if (!cleanedPhone) {
      setError("Please enter your mobile number.");
      return;
    }

    if (cleanedPhone.length !== 10) {
      setError(
        "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    try {
      setLoading(true);

      // Phone OTP temporarily unavailable
      await new Promise((resolve) =>
        setTimeout(resolve, 400)
      );

      setMessage(
        "Phone OTP login is coming soon. Please use Email or Google Sign In for now."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* ================= PHONE FORM ================= */}

      <form onSubmit={handleSendOTP}>
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Mobile Number
          </label>

          <div className="flex">
            {/* Country Code */}

            <div className="flex items-center rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 px-4 text-sm font-medium text-gray-700">
              +91
            </div>

            {/* Phone Number */}

            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="Enter 10-digit mobile number"
              value={phone}
              onChange={(e) => {
                const value = e.target.value
                  .replace(/\D/g, "")
                  .slice(0, 10);

                setPhone(value);

                if (error) {
                  setError("");
                }

                if (message) {
                  setMessage("");
                }
              }}
              className="w-full rounded-r-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
            />
          </div>
        </div>

        {/* Error */}

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Coming Soon Message */}

        {message && (
          <p className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
            {message}
          </p>
        )}

        {/* Send OTP */}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center rounded-xl bg-black py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Please wait..." : "Send OTP"}
        </button>
      </form>

      {/* Back */}

      <button
        type="button"
        onClick={onBack}
        disabled={loading}
        className="mt-4 w-full text-sm font-medium text-gray-500 transition hover:text-black"
      >
        ← Back to Email Login
      </button>
    </div>
  );
}