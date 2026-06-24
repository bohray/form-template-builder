"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { updateTemplate } from "@/store/Template/templateSlice";
import EmptyState from "./EmptyState";
import SectionCard from "./SectionCard";

const SelectedTemplateEditor = ({ onNew }) => {
  const dispatch = useDispatch();
  const templates = useSelector((state) => state.template.templates);
  const selectedTemplateId = useSelector(
    (state) => state.template.selectedTemplateId,
  );

  const selectedTemplate = templates.find((t) => t.id === selectedTemplateId);

  const { setNodeRef, isOver } = useDroppable({ id: "canvas-drop" });

  if (!selectedTemplate) {
    return <EmptyState onNew={onNew} />;
  }

  const commit = (sections) =>
    dispatch(updateTemplate({ ...selectedTemplate, sections }));

  const updateSection = (sectionId, changes) =>
    commit(
      selectedTemplate.sections.map((s) =>
        s.id === sectionId ? { ...s, ...changes } : s,
      ),
    );

  const deleteSection = (sectionId) =>
    commit(selectedTemplate.sections.filter((s) => s.id !== sectionId));

  const fieldsOf = (sectionId) =>
    selectedTemplate.sections.find((s) => s.id === sectionId)?.fields ?? [];

  const updateField = (sectionId, fieldId, changes) =>
    updateSection(sectionId, {
      fields: fieldsOf(sectionId).map((f) =>
        f.id === fieldId ? { ...f, ...changes } : f,
      ),
    });

  const deleteField = (sectionId, fieldId) =>
    updateSection(sectionId, {
      fields: fieldsOf(sectionId).filter((f) => f.id !== fieldId),
    });

  const hasSections = selectedTemplate.sections.length > 0;

  return (
    <div
      ref={setNodeRef}
      className={`p-4 border-2 border-dashed rounded ${
        hasSections ? "min-h-[200px]" : "min-h-[80vh]"
      } ${isOver ? "border-blue-500 bg-blue-50" : "border-gray-300"}`}
    >
      {!hasSections && (
        <div className="flex items-center justify-center text-center text-gray-400 min-h-[70vh]">
          Drag section styles (H1, H2, H3) here to get started
        </div>
      )}

      <SortableContext
        items={selectedTemplate.sections.map((s) => s.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4 mt-2">
          {selectedTemplate.sections.map((section) => (
            <SectionCard
              key={section.id}
              section={section}
              onChange={(changes) => updateSection(section.id, changes)}
              onDelete={() => deleteSection(section.id)}
              onFieldChange={(fieldId, changes) =>
                updateField(section.id, fieldId, changes)
              }
              onFieldDelete={(fieldId) => deleteField(section.id, fieldId)}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export default SelectedTemplateEditor;
