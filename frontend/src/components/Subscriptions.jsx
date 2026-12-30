import { useState } from "react";

function Subscription({ onGetStarted }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter an email address to continue.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(trimmed)) {
      setError("Please enter a valid email address (e.g. name@example.com).");
      return;
    }
    setError("");
    onGetStarted?.(trimmed);
  };

  return (
    <div className="flex flex-col items-center gap-4 py-12">
      <div className="text-center text-gray-200 max-w-xl">
        Ready to watch? Enter your email to create or restart your membership.
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-xl"
        noValidate
      >
        <input
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          className={`flex-1 bg-gray-900/70 border rounded px-5 py-3.5 outline-none text-white placeholder-gray-400 ${
            error ? "border-red-500" : "border-gray-500 focus:border-white"
          }`}
          type="email"
          placeholder="Email address"
        />
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 transition text-white text-lg font-bold py-3.5 px-7 rounded whitespace-nowrap cursor-pointer"
        >
          Get Started ❯
        </button>
      </form>
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </div>
  );
}

export default Subscription;
