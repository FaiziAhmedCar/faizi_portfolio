'use client';

import { useRef, useState } from "react";
import Image from "next/image";
import { cloudifyUrl } from "../lib/cloudify";

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const handelChange = ({ target: { name, value } }) => {
    setForm({ ...form, [name]: value });
  };
  
  const handelSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        throw new Error("Failed to save message");
      }

      setLoading(false);
      alert("Thank you. I will get back to you as soon as possible.");
      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setLoading(false);
      console.log(error);
      alert("Something went wrong.");
    }
  };

  return (
    <section ref={sectionRef} className="c-space my-16 sm:my-20" id="contact" >
      <div className="relative flex items-center justify-center flex-col grid-container shadow-inner shadow-white-500 py-8 sm:py-16">
        <div className="contact-container py-4 sm:py-10">
          <div data-reveal="" className="contact-reveal flex items-center gap-3">
            <h2 className="head-text">Let&apos;s get in touch</h2>
            {/* Animated SVG signal waves */}
            <svg className="w-7 h-7 text-indigo-400 shrink-0" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" fill="currentColor" className="animate-pulse" />
              <path
                d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="animate-pulse"
              />
              <path
                d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p data-reveal="" style={{ "--reveal-delay": "60ms" }} className="contact-reveal text-base sm:text-lg text-white-600 mt-3 ">
            If you have any questions or would like to work together, please
            don't hesitate to contact me.
          </p>
          <form
            ref={formRef}
            onSubmit={handelSubmit}
            className="mt-10 flex flex-col space-y-6"
          >
            <label data-reveal="" style={{ "--reveal-delay": "100ms" }} className="contact-reveal space-y-3">
              <span className="field-label">Full Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handelChange}
                required
                className="field-input border border-transparent focus:border-indigo-500/60 transition-colors"
                placeholder="eg: Faizi Ahmed"
              />
            </label>
            <label data-reveal="" style={{ "--reveal-delay": "140ms" }} className="contact-reveal space-y-3">
              <span className="field-label">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handelChange}
                required
                className="field-input border border-transparent focus:border-indigo-500/60 transition-colors"
                placeholder="eg: faiziahmedcar@gmail.com"
              />
            </label>
            <label data-reveal="" style={{ "--reveal-delay": "180ms" }} className="contact-reveal space-y-3">
              <span className="field-label">Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handelChange}
                required
                rows={5}
                className="field-input border border-transparent focus:border-indigo-500/60 transition-colors"
                placeholder="Write your message here..."
              />
            </label>
            <button
              className="contact-reveal field-btn group relative overflow-hidden border border-black-300 hover:border-indigo-500/60 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all"
              type="submit"
              disabled={loading}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />
              <span className="relative z-10">{loading ? "Sending..." : "Send Message"}</span>
              <Image
                src={cloudifyUrl("./assets/arrow-up.png")}
                alt="arrow-up"
                width={10}
                height={10}
                className="field-btn_arrow relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
