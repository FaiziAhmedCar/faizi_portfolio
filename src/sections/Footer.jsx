import Image from "next/image";
import { cloudifyUrl } from "../lib/cloudify";

const Footer = () => {
  return (
    <footer className="c-space pt-7 pb-6 border-t border-black-300 flex flex-col sm:flex-row justify-between items-center text-center gap-4">
      <div className="text-white-500 gap-2 flex text-sm">
        <p>Terms &amp; Conditions</p>
        <p>|</p>
        <p>Privacy Policy</p>
      </div>
      <div className="flex gap-3">
        <div className="social-icon group">
          <a
            href="https://github.com/FaiziAhmedCar"
            target="_blank"
            rel="noreferrer"
            aria-label="Faizi Ahmed GitHub profile"
            className="flex items-center justify-center w-full h-full"
          >
            <Image
              src={cloudifyUrl("/assets/github.svg")}
              alt="GitHub"
              width={24}
              height={24}
              className="w-3/5 h-3/5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
            />
          </a>
        </div>
        <div className="social-icon group">
          <a
            href="https://www.linkedin.com/in/faizi-ahmed-b2680b28b/"
            target="_blank"
            rel="noreferrer"
            aria-label="Faizi Ahmed LinkedIn profile"
            className="flex items-center justify-center w-full h-full"
          >
            <Image
              src={cloudifyUrl("/assets/linkedin.png")}
              alt="LinkedIn"
              width={24}
              height={24}
              className="w-3/5 h-3/5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            />
          </a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <p className="text-white-500 text-sm">© 2025 Faizi Ahmed. All rights reserved.</p>
        <a
          href="#home"
          aria-label="Back to top"
          className="w-9 h-9 rounded-full border border-black-300 bg-black-200 flex items-center justify-center text-white-600 hover:text-white hover:border-indigo-500/60 hover:-translate-y-1 transition-all duration-300"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 19V5M12 5L6 11M12 5L18 11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
