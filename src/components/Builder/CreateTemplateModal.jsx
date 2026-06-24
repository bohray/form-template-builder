"use client";

import { useDispatch, useSelector } from "react-redux";
import { addTemplate, selectTemplate } from "@/store/Template/templateSlice";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

export default function CreateTemplateModal({ open, onClose }) {
  const dispatch = useDispatch();
  const templates = useSelector((state) => state.template.templates);
  const [templateName, setTemplateName] = useState("");

  if (!open) return null;

  const atLimit = templates.length >= 5;

  const handleClose = () => {
    setTemplateName("");
    onClose();
  };

  const handleCreate = () => {
    if (!templateName.trim() || atLimit) return;

    const newTemplate = {
      id: uuidv4(),
      name: templateName.trim(),
      sections: [],
    };

    dispatch(addTemplate(newTemplate));
    dispatch(selectTemplate(newTemplate.id));
    handleClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
      onClick={handleClose}
    >
      <div
        className="bg-white border rounded shadow p-4 w-80"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-sm font-semibold mb-3">New template</h3>
        <input
          type="text"
          className="border p-2 w-full text-sm rounded mb-3"
          placeholder="Template name"
          value={templateName}
          onChange={(e) => setTemplateName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          autoFocus
        />
        {atLimit && (
          <p className="text-xs text-red-500 mb-2">
            You can have up to 5 templates.
          </p>
        )}
        <div className="flex justify-between gap-4 text-sm">
          <button
            onClick={handleClose}
            className="px-4 py-1.5 rounded-md bg-red-500 text-white font-medium transition duration-150 ease-in-out hover:bg-red-600 active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={!templateName.trim() || atLimit}
            className="px-4 py-1.5 rounded-md bg-blue-500 text-white font-medium transition duration-150 ease-in-out hover:bg-blue-400 active:scale-95 disabled:bg-blue-300 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
