import { useState, useTransition, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

function Contact() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactFormData>({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });
  const [submitted, setSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  function onSubmit() {
    startTransition(async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 3000));

        setSubmitted(true);
        reset();
        setTimeout(() => {
          navigate("/");
        }, 2000);
      } catch {
        setError("root", {
          message: "Something went wrong. Please try again.",
        });
      }
    });
  }
  const { ref: nameRegisterRef, ...nameRegisterRest } = register("name", {
    required: "Name is required.",
    minLength: {
      value: 2,
      message: "Name must be at least 2 characters.",
    },
  });

  // Combine React Hook Form's ref with your own
  const setNameRef = (el: HTMLInputElement | null) => {
    nameRegisterRef(el); // React Hook Form needs this
    (nameRef as React.MutableRefObject<HTMLInputElement | null>).current = el;
  };

  return (
    <section className="py-12 max-w-lg">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 border-l-4 border-brand pl-4">
        Get in Touch
      </h2>

      {submitted && (
        <div className="bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-800 dark:text-green-200 px-4 py-3 rounded-lg mb-6">
          ✅ Thanks for reaching out! Redirecting you home...
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1">
          <label
            htmlFor="name"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Name *
          </label>
          <input
            type="text"
            id="name"
            placeholder="Enter your name"
            aria-invalid={errors.name ? "true" : "false"}
            className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-gray-800 dark:text-white ${
              errors.name
                ? "border-red-500"
                : "border-gray-300 dark:border-gray-600"
            }`}
            ref={setNameRef}
            {...nameRegisterRest}
          />
          {errors.name && (
            <p role="alert" className="text-red-500 text-xs mt-1">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="email"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Email *
          </label>
          <input
            type="email"
            id="email"
            placeholder="example@domain.com"
            aria-invalid={errors.email ? "true" : "false"}
            className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-gray-800 dark:text-white ${
              errors.email
                ? "border-red-500"
                : "border-gray-300 dark:border-gray-600"
            }`}
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address.",
              },
            })}
          />
          {errors.email && (
            <p role="alert" className="text-red-500 text-xs mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="message"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Message *
          </label>
          <textarea
            id="message"
            placeholder="Enter your message (min. 20 characters)"
            rows={5}
            aria-invalid={errors.message ? "true" : "false"}
            className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-gray-800 dark:text-white resize-none ${
              errors.message
                ? "border-red-500"
                : "border-gray-300 dark:border-gray-600"
            }`}
            {...register("message", {
              required: "Message is required.",
              minLength: {
                value: 20,
                message: "Message must be at least 20 characters.",
              },
            })}
          />
          {errors.message && (
            <p role="alert" className="text-red-500 text-xs mt-1">
              {errors.message.message}
            </p>
          )}
        </div>

        <p className="text-xs text-gray-400">* Required fields</p>

        <button
          type="submit"
          disabled={isPending}
          className="bg-brand text-white px-6 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Sending..." : "Send Message"}
        </button>
        {errors.root && (
          <p role="alert" className="text-red-500 text-sm mt-2">
            {errors.root.message}
          </p>
        )}
      </form>
    </section>
  );
}

export default Contact;
