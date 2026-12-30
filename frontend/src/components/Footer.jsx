import { useState } from "react";

const Footer = () => {
  const [language, setLanguage] = useState("English");

  return (
    <footer className="py-14 px-6 md:px-16 lg:px-24 text-sm text-gray-400 border-t border-white/10">
      <div className="mb-8 underline">Questions? Contact us.</div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 underline">
        <ul className="space-y-2.5">
          <li>FAQ</li>
          <li>Investor Relations</li>
          <li>Privacy</li>
          <li>Speed Test</li>
        </ul>
        <ul className="space-y-2.5">
          <li>Help Centre</li>
          <li>Jobs</li>
          <li>Cookie Preferences</li>
          <li>Legal Notices</li>
        </ul>
        <ul className="space-y-2.5">
          <li>Account</li>
          <li>Ways to Watch</li>
          <li>Corporate Information</li>
          <li>Only on Netflix</li>
        </ul>
        <ul className="space-y-2.5">
          <li>Media Centre</li>
          <li>Terms of Use</li>
          <li>Contact Us</li>
        </ul>
      </div>

      <div className="mt-8">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          aria-label="Footer language"
          className="bg-black text-white border border-gray-500 py-1.5 px-3 pr-10 rounded outline-none cursor-pointer"
        >
          <option className="text-black" value="English">
            English
          </option>
          <option className="text-black" value="Hindi">
            Hindi
          </option>
        </select>
      </div>

      <div className="mt-6">
        <div>Netflix India</div>
        <div className="text-xs text-gray-500 mt-3">
          Demo project UI built with React, Vite &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
