"use client";

import React, { useState } from "react";
import TopBar from "../Builder/TopBar/TopBar";
import Sidebar from "../Builder/SideBar";
import SelectedTemplateEditor from "../Builder/TemplateEditor/SelectedTemplateEditor";
import TemplateDetails from "../Builder/TemplateEditor/TemplateDetails";
import CreateTemplateModal from "../Builder/CreateTemplateModal";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useDispatch, useSelector } from "react-redux";
import { updateTemplate } from "@/store/Template/templateSlice";
import { v4 as uuidv4 } from "uuid";

const FIELD_TYPES = ["text", "number", "enum", "boolean"];

const BuilderLayout = () => {
  const dispatch = useDispatch();
  const templates = useSelector((state) => state.template.templates);
  const selectedTemplateId = useSelector(
    (state) => state.template.selectedTemplateId
  );

  const [activeDragItem, setActiveDragItem] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);

  const openCreate = () => setCreateOpen(true);

  // Small distance so a click on a drag handle doesn't start a drag immediately.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  // Which section an "over" target belongs to (a field's parent, a section, or none).
  const resolveSectionId = (over) => {
    const o = over.data.current || {};
    if (o.kind === "field") return o.sectionId;
    if (o.kind === "section") return over.id;
    return null;
  };

  const handleDragEnd = (event) => {
    const { over, active } = event;
    setActiveDragItem(null);
    if (!over || !active) return;

    const selectedTemplate = templates.find((t) => t.id === selectedTemplateId);
    if (!selectedTemplate) return;

    const a = active.data.current || {};
    const o = over.data.current || {};

    // ---------- Add a new block from the palette ----------
    if (a.fromPalette) {
      if (a.type === "section") {
        const newSection = {
          id: uuidv4(),
          title: "Untitled section",
          style: a.style,
          fields: [],
        };
        dispatch(
          updateTemplate({
            ...selectedTemplate,
            sections: [...selectedTemplate.sections, newSection],
          })
        );
        return;
      }

      if (FIELD_TYPES.includes(a.type)) {
        const targetSectionId = resolveSectionId(over);
        if (!targetSectionId) return;

        const newField = {
          id: uuidv4(),
          label: "Untitled field",
          type: a.type,
          ...(a.type === "enum" && {
            variant: a.variant,
            options: ["Option 1"],
          }),
        };

        const sections = selectedTemplate.sections.map((s) => {
          if (s.id !== targetSectionId) return s;
          const fields = [...s.fields];
          const at =
            o.kind === "field"
              ? fields.findIndex((f) => f.id === over.id)
              : fields.length;
          fields.splice(at < 0 ? fields.length : at, 0, newField);
          return { ...s, fields };
        });

        dispatch(updateTemplate({ ...selectedTemplate, sections }));
      }
      return;
    }

    // ---------- Reorder existing blocks ----------
    if (active.id === over.id) return;

    // Reorder a section within the template
    if (a.kind === "section") {
      const ids = selectedTemplate.sections.map((s) => s.id);
      const from = ids.indexOf(active.id);
      let to;
      if (o.kind === "section") to = ids.indexOf(over.id);
      else if (o.kind === "field") to = ids.indexOf(o.sectionId);
      else to = ids.length - 1;
      if (from === -1 || to === -1) return;

      dispatch(
        updateTemplate({
          ...selectedTemplate,
          sections: arrayMove(selectedTemplate.sections, from, to),
        })
      );
      return;
    }

    // Reorder a field (within a section or across sections)
    if (a.kind === "field") {
      const toSectionId = resolveSectionId(over);
      if (!toSectionId) return;

      const sections = selectedTemplate.sections.map((s) => ({
        ...s,
        fields: [...s.fields],
      }));

      const fromSec = sections.find((s) => s.id === a.sectionId);
      const toSec = sections.find((s) => s.id === toSectionId);
      if (!fromSec || !toSec) return;

      const fromIdx = fromSec.fields.findIndex((f) => f.id === active.id);
      if (fromIdx === -1) return;
      const [moving] = fromSec.fields.splice(fromIdx, 1);

      let at =
        o.kind === "field"
          ? toSec.fields.findIndex((f) => f.id === over.id)
          : toSec.fields.length;
      if (at < 0) at = toSec.fields.length;
      toSec.fields.splice(at, 0, moving);

      dispatch(updateTemplate({ ...selectedTemplate, sections }));
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <TopBar onNew={openCreate} />
      <CreateTemplateModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
      <DndContext
        id="form-builder-dnd"
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={(event) => {
          setActiveDragItem(event.active?.data?.current || null);
        }}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveDragItem(null)}
      >
        <div className="flex flex-1 overflow-hidden">
          <div className="w-1/3 border-r p-4 bg-white overflow-y-auto">
            <Sidebar />
          </div>
          <div className="w-2/3 p-4 overflow-y-auto">
            <TemplateDetails />
            <SelectedTemplateEditor onNew={openCreate} />
          </div>
        </div>

        <DragOverlay>
          {activeDragItem ? (
            <div className="border px-3 py-2 rounded bg-gray-200 text-sm text-center shadow-md">
              {activeDragItem.label || activeDragItem.title || "Item"}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default BuilderLayout;
