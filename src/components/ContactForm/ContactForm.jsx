import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    emailjs
      .sendForm(
        "service_7ux6j0i",
        "template_iswuopx",
        form.current,
        "gDq3dCJsXbmYEDw-k"
      )
      .then(
        () => {
          setMessage("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setMessage("❌ Failed to send message. Please try again later.");
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <motion.form
      ref={form}
      onSubmit={sendEmail}
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white p-12 rounded-3xl shadow-2xl space-y-6 relative z-10"
    >
      <h3 className="text-2xl font-bold text-[#04172A]">Send Us a Message</h3>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#AF3B01]"
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#AF3B01]"
        />
      </div>

      <input
        type="text"
        name="subject"
        placeholder="Subject"
        required
        className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#AF3B01]"
      />

      <textarea
        name="message"
        placeholder="Your Message"
        rows={5}
        required
        className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#AF3B01]"
      ></textarea>

      <button
        type="submit"
        disabled={loading}
        className={`w-full bg-[#AF3B01] text-white py-4 rounded-full font-bold transition ${
          loading ? "opacity-70 cursor-not-allowed" : "hover:bg-[#8c3000]"
        }`}
      >
        {loading ? "Sending..." : "Send Message"}
      </button>

      {message && (
        <p
          className={`text-center text-sm font-medium ${
            message.startsWith("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </motion.form>
  );
}
