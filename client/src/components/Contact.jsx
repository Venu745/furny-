
import React, { useState } from "react";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      return toast.error("Please fill all fields");
    }

    console.log("User Message:", form);

    toast.success("Your message has been sent!");
    
    // reset form
    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="mt-16 px-4 pb-16 max-w-5xl mx-auto">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold">Contact Us</h1>
        <p className="text-gray-500 mt-2">
          Have a problem? We’re here to help you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">

        {/* LEFT: FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded outline-none"
          />

          <textarea
            name="message"
            placeholder="Describe your problem..."
            value={form.message}
            onChange={handleChange}
            rows="5"
            className="w-full border px-3 py-2 rounded outline-none"
          />

          <button className="w-full bg-black text-white py-2">
            Send Message
          </button>
        </form>

        {/* RIGHT: HELP OPTIONS */}
        <div className="space-y-6">

          <div className="border p-4 rounded">
            <h3 className="font-semibold">📦 Order Issues</h3>
            <p className="text-gray-500 text-sm">
              Track your order or report delivery problems.
            </p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">💳 Payment Help</h3>
            <p className="text-gray-500 text-sm">
              Facing payment failure or refund issues? Contact us.
            </p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">🔁 Returns & Refunds</h3>
            <p className="text-gray-500 text-sm">
              Need to return a product? We’ll guide you.
            </p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">📧 Email Support</h3>
            <p className="text-gray-500 text-sm">
              support@furny.com
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;