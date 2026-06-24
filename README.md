# Form Template Builder

A drag-and-drop builder for creating reusable, multi-section form templates — then filling them out and capturing submissions. A lightweight, self-hosted take on the Typeform/Tally/Google Forms authoring experience.

**🔗 Live demo: [form-template-builder-tawny.vercel.app](https://form-template-builder-tawny.vercel.app/)**

> Loads with ready-made demo templates (Job Application, Customer Feedback, Event Registration), so it's usable the moment it opens — no empty canvas.

## The problem

Teams constantly need structured intake forms — job applications, onboarding checklists, feedback surveys, event sign-ups — but hardcoding each one is slow and rigid, and a non-developer can't change a field without filing a ticket. This tool lets anyone assemble a form visually from building blocks, edit it in place, save it as a named template, and reuse it.

## Who it's for

Internal-tools and ops use cases where a non-technical user needs to author and update forms without touching code.

## Features

- **Drag-and-drop authoring** — drag section headings (H1/H2/H3) onto the canvas and field elements into sections, powered by [@dnd-kit](https://dndkit.com/).
- **Drag-to-reorder** — reorder sections, reorder fields within a section, and move fields between sections via dedicated drag handles (so dragging never fights with editing).
- **Inline editing** — section titles, field labels, and dropdown/radio options are all edited directly on the canvas. No modals, no native prompts.
- **Live field previews** — each field shows a disabled preview of its real control as you build, so you see exactly what the form will look like without leaving the builder.
- **Multi-level sections** — H1/H2/H3 heading styles carry through to the rendered form for visual hierarchy.
- **Every common field type** — text, number, enums rendered as dropdown or radio, and yes/no booleans.
- **Multiple templates** — manage up to five named templates with a tabbed switcher; create and delete with confirmation.
- **Fill mode** — render any template as a real, responsive form with required-field validation and a success confirmation on submit.
- **Local persistence** — templates and submissions are saved to `localStorage`, so work survives a refresh with no backend. Seed demos load automatically when storage is empty.

## Tech stack

- **Next.js 15** (App Router) · **React 19**
- **Redux Toolkit** for template/builder state
- **@dnd-kit** (`core` + `sortable`) for drag-and-drop and reordering
- **Tailwind CSS** for styling

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

1. Pick a demo template from the tabs, or create a new one with **+ New Template**.
2. Drag **section styles** (H1/H2/H3) from the left palette onto the canvas, then rename them inline.
3. Drag **field elements** into a section and configure their labels/options inline — each field previews its real control beneath the editor.
4. Drag the **⠿** handles to reorder sections and fields.
5. Hit **Fill Form** to render the template as a working, validated form and submit it.

## Project structure

```
src/
├── app/
│   ├── page.js                 # builder (home)
│   ├── form/page.js            # fill-form view
│   ├── layout.js               # root layout + metadata + icon
│   └── icon.svg                # app favicon
├── components/
│   ├── Layout/BuilderLayout.jsx        # DndContext + drag/add/reorder logic
│   ├── Builder/
│   │   ├── SideBar.jsx                 # palette of section/field elements
│   │   ├── CreateTemplateModal.jsx     # new-template dialog
│   │   ├── TopBar/                     # template tabs + Fill Form action
│   │   └── TemplateEditor/             # canvas, sections, fields, empty state
│   └── Form/
│       ├── Form.jsx                    # fill-mode form + submit/success
│       └── RenderField.jsx             # shared field renderer (builder preview + fill)
├── store/                      # Redux store + template slice
└── utils/
    ├── ClientProvider.js       # store provider + seed/hydration loader
    ├── storeTemplate.js        # localStorage read/write
    └── seedTemplates.js        # demo templates loaded on first visit
```

Builder state lives in a single Redux slice (`src/store/Template/templateSlice.js`) and is mirrored to `localStorage` on every change (`src/utils/storeTemplate.js`). `RenderField` is shared between the builder's live previews and the fill-mode form, so the preview and the real thing can never drift apart.

## Resetting demo data

Edits persist to `localStorage`. To restore the original demo templates, clear the saved data in the browser console and reload:

```js
localStorage.removeItem("form_templates");
location.reload();
```
