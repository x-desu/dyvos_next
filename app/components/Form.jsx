"use client";

import Form from "next/form";
import { submitForm } from "@/app/actions";
import { useFormStatus } from "react-dom";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export function FormButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-11 bg-white px-5 py-3 text-sm font-semibold text-[#07151c] disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

const ContactForm = () => {
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    if (!formData) return;

    try {
      await submitForm(formData);
      toast("Message sent");
      setError(null);
    } catch (err) {
      toast("The message could not be sent");
      setError("The message could not be sent. Please try again, or email info@dyvostech.com.");
    }
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <div>
        <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Tell us what the team needs.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-[#d7e6ea]">
          Share the workflow, the system you want to replace, or the reporting
          gap. We reply from info@dyvostech.com.
        </p>
        <Form action={handleSubmit} className="mt-8 flex flex-col gap-5">
          <label className="flex flex-col gap-2 text-sm text-[#d7e6ea]">
            Name
            <input
              required
              type="text"
              name="name"
              autoComplete="name"
              className="min-h-11 border border-white/30 bg-transparent px-3 text-white"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-[#d7e6ea]">
            Email
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              className="min-h-11 border border-white/30 bg-transparent px-3 text-white"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-[#d7e6ea]">
            Subject
            <input
              required
              type="text"
              name="subject"
              className="min-h-11 border border-white/30 bg-transparent px-3 text-white"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-[#d7e6ea]">
            Message
            <textarea
              required
              name="message"
              className="min-h-36 border border-white/30 bg-transparent px-3 py-3 text-white"
            />
          </label>
          {error ? <p className="text-sm text-[#f3c7c7]">{error}</p> : null}
          <div>
            <FormButton />
          </div>
        </Form>
      </div>
      <aside className="border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <h3 className="text-lg font-semibold text-white">Contact</h3>
        <p className="mt-3 text-sm leading-6 text-[#d7e6ea]">Email</p>
        <a className="mt-1 inline-block text-white underline" href="mailto:info@dyvostech.com">
          info@dyvostech.com
        </a>
      </aside>
      <Toaster position="bottom-right" />
    </div>
  );
};

export default ContactForm;
