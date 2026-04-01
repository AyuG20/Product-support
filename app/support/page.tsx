"use client";

import { useEffect, useState } from "react";
import FormInput from "../Components/FormInput";

type FormFieldElement =
  | HTMLTextAreaElement
  | HTMLSelectElement
  | HTMLInputElement;

type SupportFormData = {
  name: string;
  email: string;
  productId: string;
  issueDescription: string;
  description: string;
};

type SupportFormErrors = {
  name: string;
  email: string;
  productId: string;
};

export default function SupportPage() {
  const [formData, setFormData] = useState<SupportFormData>({
    name: "",
    email: "",
    productId: "",
    issueDescription: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [err, setErr] = useState<SupportFormErrors>({
    name: "",
    email: "",
    productId: ""
  });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  useEffect(() => {
    if (!submitted) return;

    const timer = setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [submitted]);

  const handleChange = (e: React.ChangeEvent<FormFieldElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (name in err && err[name as keyof SupportFormErrors]) {
      setErr((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.productId.trim()
    ) {
      setErr({
        ...err,
        name: "Please enter valid name",
        email: "Please enter valid email",
        productId: "Please enter valid product ID"
      });
      return;
    }
    if (!emailRegex.test(formData.email)) {
      setErr({
        ...err,
        email: "Please enter a valid email address."
      });
      return;
    }
    setErr({
      name: "",
      email: "",
      productId: ""
    });
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      productId: "",
      issueDescription: "",
      description: "",
    });
  };

  return (
    <>
      <div className="mx-auto bg-slate-50 max-w-7xl px-4 py-12">
        {submitted ? (
          <div className="mx-auto mb-6 max-w-3xl rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-800">
            <h2 className="mb-2 text-xl font-bold">
              Support Request Submitted
            </h2>
            <p>
              Thank you for reaching out! Your support request has been
              submitted successfully. Our team will review your issue and get
              back to you within 24-48 hours.
            </p>
          </div>
        ) : (
          <>
            <header className="mb-10 text-center">
              <h1 className="text-3xl font-bold text-slate-900">
                Product Support Form
              </h1>
              <p className="text-slate-500">
                Fill out the form below to submit a support request. Our team
                will get back to you within 24-48 hours.
              </p>
            </header>
            <div className="flex justify-center">
              <FormInput
                fields={[
                  {
                    label: "Name",
                    name: "name",
                    value: formData.name,
                    type: "text",
                    placeholder: "Enter your name...",
                    error: err.name,
                    required: true,
                  },
                  {
                    label: "Email",
                    name: "email",
                    value: formData.email,
                    type: "email",
                    placeholder: "Enter your email...",
                    error: err.email,
                    required: true,
                  },
                  {
                    label: "Product ID",
                    name: "productId",
                    value: formData.productId,
                    type: "text",
                    placeholder: "Enter product ID...",
                    error: err.productId,
                    required: true,
                  },
                  {
                    label: "Issue Description",
                    name: "issueDescription",
                    value: formData.issueDescription,
                    type: "select",
                    placeholder: "Select issue description...",
                    error: "",
                    options: [
                      { label: "Damaged Product", value: "damaged-product" },
                      { label: "Wrong Item Delivered", value: "wrong-item" },
                      {
                        label: "Missing Accessories",
                        value: "missing-accessories",
                      },
                      { label: "Warranty Support", value: "warranty-support" },
                    ],
                  },
                  {
                    label: "Description",
                    name: "description",
                    value: formData.description,
                    type: "textarea",
                    placeholder: "Enter product description...",
                    error: "",
                  },
                ]}
                onClick={handleSubmit}
                onChange={handleChange}
                buttonText="Submit Support Request"
              />
            </div>
          </>
        )}
      </div>
    </>
  );
}
