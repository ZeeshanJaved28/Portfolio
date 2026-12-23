"use client";

import { useState, useRef } from "react";
import emailjs from "emailjs-com";
import { toast } from "sonner";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<{ email?: string }>({});
  const [isSending, setIsSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === "email" && formErrors.email) {
      setFormErrors({});
    }
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    // validate email
    if (!validateEmail(form.email)) {
      setFormErrors({ email: "Please enter a valid email address" });
      return;
    }

    setIsSending(true);

    try {
      await emailjs.sendForm(
        "service_qjxiwkq",
        "template_a2wyy64",
        formRef.current!,
        "Gto8IBahhX8VwQ2-l", // public key
      );

      setForm({ name: "", email: "", phone: "", message: "" });
      setFormErrors({});
      toast.success("Message sent successfully!", {
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
    } catch (err) {
      console.error("EmailJS Error:", err);

      toast.error("Message could not be sent!", {
        description: "Something went wrong. Please try again later.",
      });
    } finally {
      // success ho ya error, button hamesha wapas "Send" ban jaye
      setIsSending(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      {/* Name Field */}
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        required
        placeholder="Full Name"
        className="w-full border rounded p-2 placeholder:text-sm"
      />

      {/* Email and Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="min-w-0">
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Email"
            className={`w-full border rounded p-2 placeholder:text-sm ${
              formErrors.email ? "border-red-500" : ""
            }`}
          />
          {formErrors.email && (
            <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
          )}
        </div>

        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone number (Optional)"
          className="w-full min-w-0 border rounded p-2 placeholder:text-sm"
        />
      </div>

      {/* Message */}
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        required
        rows={5}
        placeholder="Message"
        className="w-full border rounded p-2 placeholder:text-sm"
      />

      {/* Submit button */}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="bg-primary text-primary-foreground px-4 py-2 rounded disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={isSending}
        >
          {isSending ? "Sending…" : "Send"}
        </button>
      </div>
    </form>
  );
}
