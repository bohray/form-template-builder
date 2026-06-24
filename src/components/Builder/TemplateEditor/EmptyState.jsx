import React from "react";

const EmptyState = ({ onNew }) => (
  <div className="flex flex-col items-center justify-center text-center min-h-[85vh] px-4 border-2 border-dashed rounded-lg">
    <h2 className="text-2xl font-bold text-gray-800">Build a form template</h2>
    <p className="mt-2 max-w-md text-gray-500">
      Create a template, drag sections and fields onto the canvas, then fill it
      out as a real form.
    </p>
    <button
      onClick={onNew}
      className="mt-6 px-5 py-2.5 rounded-md bg-blue-500 text-white text-sm font-medium hover:bg-blue-400"
    >
      + Create your first template
    </button>
    <ol className="mt-8 text-sm text-gray-500 space-y-1 text-left">
      <li>1. Create a template</li>
      <li>2. Drag in sections &amp; fields</li>
      <li>3. Hit &ldquo;Fill Form&rdquo; to use it</li>
    </ol>
  </div>
);

export default EmptyState;
