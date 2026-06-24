"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import RenderField from "@/components/Form/RenderField";
import FormSkeleton from "./FormSkeleton";

const sectionHeadingClass = {
  H1: "text-3xl font-bold",
  H2: "text-2xl font-semibold",
  H3: "text-xl font-medium",
};

const Form = () => {
  const router = useRouter();
  const selectedTemplateId = useSelector(
    (state) => state.template.selectedTemplateId,
  );
  const templates = useSelector((state) => state.template.templates);
  const selectedTemplate = templates.find((t) => t.id === selectedTemplateId);

  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  // Single useEffect handles hydration wait + redirect logic
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!selectedTemplateId || !selectedTemplate) {
        router.replace("/");
      } else {
        setLoading(false); // ready to render
      }
    }, 400); // wait 400ms before redirect decision

    return () => clearTimeout(timeout);
  }, [selectedTemplateId, selectedTemplate, router]);

  const handleInputChange = (fieldId, value) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = () => {
    localStorage.setItem(
      `form_submission_${selectedTemplateId}`,
      JSON.stringify(formData),
    );
    setSubmitted(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 py-8 px-4">
        <FormSkeleton />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white p-5 sm:p-8 rounded-xl shadow-md">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block text-sm"
        >
          {"<--"} Back to Builder
        </Link>

        <h1 className="text-2xl sm:text-3xl font-bold mb-5">
          {selectedTemplate.name}
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="space-y-4"
        >
          {selectedTemplate.sections
            .filter(
              (section) => section.title?.trim() || section.fields.length > 0,
            )
            .map((section) => (
              <div
                key={section.id}
                className="bg-gray-50 rounded-xl p-4 sm:p-5 border border-gray-300"
              >
                <h2
                  className={`mb-3 ${
                    sectionHeadingClass[section.style] ||
                    "text-xl font-semibold"
                  }`}
                >
                  {section.title}
                </h2>
                {section.fields.length > 0 && (
                  <div className="space-y-4">
                    {section.fields.map((field) => (
                      <div key={field.id} className="flex flex-col gap-1">
                        <RenderField
                          field={field}
                          formData={formData}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

          <div className="pt-1">
            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-500 text-white px-6 py-2.5 rounded-md font-medium hover:bg-blue-400 transition"
            >
              Submit
            </button>
          </div>
        </form>

        {submitted && (
          <div
            role="status"
            className="mt-5 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700"
          >
            <span className="text-lg leading-none">✅</span>
            <span className="font-medium">Form submitted successfully</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form;
