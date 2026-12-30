import { useState } from "react";
import bgImg from "../assets/bannerbg.jpg";

const Nav = ({ onGetStarted, onSignInClick }) => {
  const [language, setLanguage] = useState("English");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const text = {
    English: {
      heading: (
        <>
          Unlimited movies,
          <br />
          shows, and more
        </>
      ),
      price: "Starts at ₹149. Cancel at any time.",
      description:
        "Ready to watch? Enter your email to create or restart your membership.",
      placeholder: "Email address",
      button: "Get Started",
      signIn: "Sign In",
      emptyErr: "Please enter an email address to continue.",
      invalidErr: "Please enter a valid email address (e.g. name@example.com).",
    },
    Hindi: {
      heading: (
        <>
          अनलिमिटेड फ़िल्में,
          <br />
          शो और बहुत कुछ
        </>
      ),
      price: "₹149 से शुरू। कभी भी कैंसल करें।",
      description:
        "देखने के लिए तैयार हैं? होम, शो, फ़िल्में और बहुत कुछ देखने के लिए ईमेल डालें।",
      placeholder: "ईमेल एड्रेस",
      button: "शुरू करें",
      signIn: "साइन इन",
      emptyErr: "आगे बढ़ने के लिए कृपया ईमेल एड्रेस डालें।",
      invalidErr: "कृपया सही ईमेल एड्रेस डालें (जैसे name@example.com)।",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError(text[language].emptyErr);
      return;
    }
    if (!/\S+@\S+\.\S+/.test(trimmed)) {
      setError(text[language].invalidErr);
      return;
    }
    setError("");
    onGetStarted?.(trimmed);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${bgImg})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/45 to-black" />

      <div className="relative z-10">
        {/* Navigation Bar */}
        <nav className="flex justify-between items-center px-6 md:px-16 lg:px-24 py-5">
          <h1 className="text-3xl md:text-4xl font-extrabold text-red-600 tracking-wide">
            NETFLIX
          </h1>

          <div className="flex items-center gap-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Language"
              className="bg-black/60 border border-gray-500 rounded px-3 py-2 text-sm outline-none cursor-pointer"
            >
              <option className="text-black" value="English">
                English
              </option>
              <option className="text-black" value="Hindi">
                Hindi
              </option>
            </select>

            <button
              type="button"
              onClick={() => onSignInClick?.(email.trim())}
              className="bg-red-600 hover:bg-red-700 transition px-4 py-2 rounded font-semibold text-sm cursor-pointer"
            >
              {text[language].signIn}
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="flex flex-col items-center justify-center text-center px-5 py-24 md:py-36">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold max-w-4xl leading-tight">
            {text[language].heading}
          </h2>

          <p className="text-lg md:text-xl mt-5">{text[language].price}</p>

          <p className="text-gray-300 mt-6 text-sm md:text-base max-w-xl">
            {text[language].description}
          </p>

          {/* Email Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 mt-6 w-full max-w-xl"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder={text[language].placeholder}
              className={`flex-1 min-w-0 bg-gray-900/75 border rounded px-5 py-4 outline-none placeholder-gray-400 transition ${
                error
                  ? "border-red-500 focus:border-red-400"
                  : "border-gray-500 focus:border-white"
              }`}
            />

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 transition text-white font-bold px-7 py-4 rounded whitespace-nowrap cursor-pointer"
            >
              {text[language].button} ❯
            </button>
          </form>

          {error && (
            <p className="text-red-400 text-sm mt-3 font-medium">{error}</p>
          )}
        </main>
      </div>
    </div>
  );
};

export default Nav;
