import React from "react";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import FieldRow from "./FieldRow";

const headingClass = {
  H1: "text-2xl font-bold",
  H2: "text-xl font-semibold",
  H3: "text-lg font-medium",
};

const SectionCard = ({
  section,
  onChange,
  onDelete,
  onFieldChange,
  onFieldDelete,
}) => {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({
    id: section.id,
    data: { kind: "section", title: section.title },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`border border-gray-300 rounded p-4 bg-white shadow-sm transition ${
        isOver ? "ring-2 ring-blue-400" : ""
      } ${isDragging ? "opacity-50" : ""}`}
    >
      <div className="flex items-center gap-2 mb-3">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 px-1"
          title="Drag to reorder section"
        >
          ⠿
        </button>
        <span className="text-xs font-mono text-gray-400 border rounded px-1.5 py-0.5">
          {section.style}
        </span>
        <input
          value={section.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Section title"
          className={`flex-1 bg-transparent outline-none border-b border-transparent focus:border-gray-300 ${
            headingClass[section.style] || "text-base font-normal"
          }`}
        />
        <button
          onClick={onDelete}
          className="text-gray-400 hover:text-red-500 text-lg leading-none"
          title="Delete section"
        >
          ×
        </button>
      </div>

      {section.fields.length === 0 ? (
        <p className="text-xs text-gray-400 italic">Drag field elements here</p>
      ) : (
        <SortableContext
          items={section.fields.map((f) => f.id)}
          strategy={verticalListSortingStrategy}
        >
          <ul className="space-y-3">
            {section.fields.map((field) => (
              <FieldRow
                key={field.id}
                field={field}
                sectionId={section.id}
                onChange={(changes) => onFieldChange(field.id, changes)}
                onDelete={() => onFieldDelete(field.id)}
              />
            ))}
          </ul>
        </SortableContext>
      )}
    </div>
  );
};

export default SectionCard;
