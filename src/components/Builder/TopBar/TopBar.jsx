"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import TemplateTabs from "./TemplateTabs";

export default function TopBar({ onNew }) {
  const templates = useSelector((state) => state.template.templates);
  const selectedTemplateId = useSelector(
    (state) => state.template.selectedTemplateId,
  );

  const selectedTemplate = templates.find((t) => t.id === selectedTemplateId);

  const isDisabled =
    !selectedTemplate || selectedTemplate.sections.length === 0;

  return (
    <div className="flex items-center justify-between px-6 py-3 border-b bg-white">
      {/* Left : Tabs */}
      <TemplateTabs onNew={onNew} />

      {/* Center: Path */}
      <div className="font-medium text-sm">
        {selectedTemplate?.name || "Form Builder"}
      </div>

      {/* Right: Actions */}
      <Link
        href={isDisabled ? "#" : "/form"}
        title={
          isDisabled
            ? "Add at least one section before filling the form"
            : "Fill out this form"
        }
        className={`text-sm font-medium px-4 py-1.5 rounded transition duration-150 ease-in-out ${
          isDisabled
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-blue-500 text-white shadow-sm hover:bg-blue-400 active:scale-95"
        }`}
        onClick={(e) => isDisabled && e.preventDefault()}
      >
        Fill Form
      </Link>
    </div>
  );
}
