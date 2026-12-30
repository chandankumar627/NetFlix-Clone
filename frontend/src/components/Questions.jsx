import { useState } from "react";

function Questions() {
  const [activeIndex, setActiveIndex] = useState(null);
  const handleToggle = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const questionAns = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service offering a wide variety of movies, shows, documentaries and more across internet-connected devices.",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device for one fixed monthly fee. Plans start at ₹149.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Enter your email on this demo page and click Get Started to jump straight into Home, Shows, Movies, New & Popular, My Netflix, and Browse by Languages.",
    },
    {
      question: "Do I need a password to explore this demo?",
      answer:
        "No! Just enter any email address and click Get Started — no authentication is required to browse all pages.",
    },
  ];

  return (
    <section className="py-10">
      <div className="text-2xl font-bold mb-4">Frequently Asked Questions</div>
      {questionAns.map((item, index) => (
        <div key={item.question} className="mb-2">
          <button
            type="button"
            onClick={() => handleToggle(index)}
            className="w-full text-left cursor-pointer text-lg sm:text-xl bg-zinc-800 hover:bg-zinc-700 transition p-5 flex items-center justify-between px-6 sm:px-8"
          >
            <span>{item.question}</span>
            <span
              className={`text-3xl leading-none transition-transform duration-300 ${
                activeIndex === index ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
          <div
            className={`bg-zinc-800 overflow-hidden text-base sm:text-lg text-gray-200 transition-all duration-300 px-6 sm:px-8 ${
              activeIndex === index ? "max-h-60 py-4 border-t border-black" : "max-h-0"
            }`}
          >
            {item.answer}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Questions;
