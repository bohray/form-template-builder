"use client";

import { useSelector } from "react-redux";

export default function TemplateTabs({ onNew }) {
  const templates = useSelector((state) => state.template.templates);

  if (templates.length >= 5) return null;

  return (
    <button
      onClick={onNew}
      className="px-4 py-1.5  rounded-md bg-blue-500 text-white text-sm transition duration-150 ease-in-out hover:bg-blue-400 active:scale-95"
    >
      + New Template
    </button>
  );
}
