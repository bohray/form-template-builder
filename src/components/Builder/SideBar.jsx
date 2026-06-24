"use client";

import { useDraggable } from "@dnd-kit/core";
import { useSelector } from "react-redux";

const sectionTypes = [
  { label: "H1 Section", style: "H1" },
  { label: "H2 Section", style: "H2" },
  { label: "H3 Section", style: "H3" },
];

const fieldTypes = [
  { label: "Text", type: "text" },
  { label: "Number", type: "number" },
  { label: "Dropdown", type: "enum", variant: "dropdown" },
  { label: "Radio", type: "enum", variant: "radio" },
  { label: "Yes / No", type: "boolean" },
];

export default function Sidebar() {
  const hasTemplate = useSelector((state) =>
    state.template.templates.some((t) => t.id === state.template.selectedTemplateId)
  );
  const disabled = !hasTemplate;

  return (
    <div className="space-y-6">
      {disabled && (
        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded p-2">
          Create or select a template to start dragging elements onto the canvas.
        </p>
      )}

      <div>
        <h2 className="text-lg font-semibold mb-3">Section Styles</h2>
        <div className="grid grid-cols-2 gap-2">
          {sectionTypes.map((item) => (
            <DraggableItem
              key={item.label}
              item={{ ...item, type: "section" }}
              disabled={disabled}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">Field Elements</h2>
        <div className="grid grid-cols-2 gap-2">
          {fieldTypes.map((item) => (
            <DraggableItem key={item.label} item={item} disabled={disabled} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DraggableItem({ item, disabled }) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: item.label,
    data: { ...item, fromPalette: true },
    disabled,
  });

  return (
    <div
      ref={setNodeRef}
      {...(disabled ? {} : listeners)}
      {...attributes}
      className={`border px-3 py-2 rounded text-sm text-center ${
        disabled
          ? "bg-gray-50 text-gray-300 cursor-not-allowed"
          : "bg-gray-100 hover:bg-gray-200 cursor-move"
      }`}
    >
      {item.label}
    </div>
  );
}
