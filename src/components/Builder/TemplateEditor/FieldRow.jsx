import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import RenderField from "@/components/Form/RenderField";

const FieldRow = ({ field, sectionId, onChange, onDelete }) => {
  const isEnum = field.type === "enum";
  const options = field.options || [];

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: field.id,
    data: { kind: "field", sectionId, label: field.label },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const updateOption = (i, value) =>
    onChange({ options: options.map((opt, idx) => (idx === i ? value : opt)) });

  const addOption = () => onChange({ options: [...options, ""] });

  const removeOption = (i) =>
    onChange({ options: options.filter((_, idx) => idx !== i) });

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`bg-gray-50 border border-gray-200 rounded p-3 ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500"
          title="Drag to reorder field"
        >
          ⠿
        </button>
        <input
          value={field.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Field label"
          className="flex-1 border rounded px-2 py-1 text-sm"
        />
        <span className="text-xs text-gray-500 whitespace-nowrap">
          {isEnum ? field.variant : field.type}
        </span>
        <button
          onClick={onDelete}
          className="text-gray-400 hover:text-red-500 text-lg leading-none"
          title="Delete field"
        >
          ×
        </button>
      </div>

      {isEnum && (
        <div className="mt-2 pl-2 space-y-1.5">
          {options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                placeholder={`Option ${i + 1}`}
                className="flex-1 border rounded px-2 py-1 text-xs"
              />
              <button
                onClick={() => removeOption(i)}
                className="text-gray-400 hover:text-red-500 text-xs"
                title="Remove option"
              >
                ×
              </button>
            </div>
          ))}
          <button
            onClick={addOption}
            className="text-xs text-blue-600 hover:underline"
          >
            + Add option
          </button>
        </div>
      )}

      <div className="mt-3 pt-3 border-t border-dashed border-gray-200">
        <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-1.5">
          Preview
        </p>
        <div className="pointer-events-none flex flex-col gap-1 opacity-90">
          <RenderField field={field} disabled hideLabel />
        </div>
      </div>
    </li>
  );
};

export default FieldRow;
