import React, { useState } from "react";
import { z } from "zod";
import { SiMinutemailer } from "react-icons/si";
import { BsStars } from "react-icons/bs";

const contactSchema = z.object({
  firstName: z.string().min(1, "Unesite ime"),
  lastName: z.string().min(1, "Unesite prezime"),
  company: z.string().optional(),
  message: z.string().min(5, "Poruka mora imati najmanje 5 karaktera"),
});

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccess(false);

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    setTimeout(() => {
      setFormData({ firstName: "", lastName: "", company: "", message: "" });
      setSuccess(true);
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <section
      id="kontakt"
      className="relative w-full py-16 px-4 sm:py-20 scroll-mt-24 overflow-hidden bg-linear-to-b from-white to-gray-200"
    >
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-100 rounded-full blur-3xl opacity-30" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 mb-12 text-center">
          <BsStars className="w-12 h-12 text-[#027E43] animate-pulse" />
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            KONTAKTIRAJTE NAS
          </h2>
          <p className="text-gray-600 max-w-2xl sm:text-lg">
            Imate pitanje ili poseban zahtev? <br /> Pošaljite nam poruku i
            odgovorićemo u najkraćem roku.
          </p>
        </div>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 flex flex-col gap-6"
        >
          {/* Inputs */}
          {[
            { name: "firstName", placeholder: "Ime" },
            { name: "lastName", placeholder: "Prezime" },
            { name: "company", placeholder: "Naziv firme (opciono)" },
          ].map((field) => (
            <div key={field.name}>
              <input
                type="text"
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={handleChange}
                className={`w-full rounded-xl border px-4 py-3 text-gray-800 outline-none transition focus:border-[#027E43] focus:ring-2 focus:ring-green-200 ${
                  errors[field.name] ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors[field.name] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[field.name]}
                </p>
              )}
            </div>
          ))}

          {/* Message */}
          <div>
            <textarea
              name="message"
              placeholder="Vaša poruka"
              value={formData.message}
              onChange={handleChange}
              className={`w-full h-32 rounded-xl border px-4 py-3 text-gray-800 outline-none resize-none transition focus:border-[#027E43] focus:ring-2 focus:ring-green-200 ${
                errors.message ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="group mt-4 flex items-center justify-center gap-3 w-full h-14 px-6 text-base font-semibold text-white bg-[#027E43] rounded-xl hover:bg-green-600 transition-all hover:cursor-pointer duration-300 shadow-xl hover:shadow-2xl hover:scale-105 sm:h-16 sm:text-lg lg:w-80 lg:text-xl"
          >
            <SiMinutemailer className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            {isSubmitting ? "Šaljem..." : "Pošalji poruku"}
          </button>

          {success && (
            <p className="text-green-700 text-center font-medium">
              Poruka je uspešno poslata ✔
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
