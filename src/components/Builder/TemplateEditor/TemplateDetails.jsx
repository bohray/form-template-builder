"use client";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectTemplate, deleteTemplate } from "@/store/Template/templateSlice";

const TemplateDetails = () => {
  const templates = useSelector((state) => state.template.templates);
  const selectedTemplateId = useSelector(
    (state) => state.template.selectedTemplateId,
  );
  const dispatch = useDispatch();

  const handleSelectTemplate = (templateId) => {
    dispatch(selectTemplate(templateId));
  };

  const handleDeleteTemplate = (e, template) => {
    e.stopPropagation();
    const ok = window.confirm(`Delete template "${template.name}"?`);
    if (ok) dispatch(deleteTemplate(template.id));
  };

  if (!templates?.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-5 border-b pb-3">
      {templates.map((template) => {
        const active = template.id === selectedTemplateId;
        return (
          <div
            key={template.id}
            onClick={() => handleSelectTemplate(template.id)}
            className={`group flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-lg border text-sm cursor-pointer transition ${
              active
                ? "bg-blue-500 text-white border-blue-600 shadow-sm"
                : "bg-white text-gray-700 border-gray-200 hover:border-blue-600 hover:bg-blue-500 hover:text-white"
            }`}
          >
            <span className="max-w-[160px] truncate">{template.name}</span>
            <button
              type="button"
              onClick={(e) => handleDeleteTemplate(e, template)}
              title="Delete template"
              className={`flex items-center justify-center w-5 h-5 rounded-full text-base leading-none transition ${
                active
                  ? "text-blue-100 hover:bg-blue-500 hover:text-white"
                  : "text-gray-400 opacity-0 group-hover:opacity-100 hover:bg-gray-200 hover:text-gray-700"
              }`}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default TemplateDetails;
