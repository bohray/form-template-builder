"use client";

import { store } from "@/store/store";
import { Provider } from "react-redux";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  loadTemplatesFromStorage,
  saveTemplatesToStorage,
} from "./storeTemplate";
import { seedTemplates } from "./seedTemplates";
import { selectTemplate, setTemplate } from "@/store/Template/templateSlice";

function InitTemplatesLoader({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const stored = loadTemplatesFromStorage();

    // First visit (or everything deleted) → load the demo templates so the
    // builder isn't empty, and persist them so edits stick.
    const templates = stored.length > 0 ? stored : seedTemplates;
    if (stored.length === 0) {
      saveTemplatesToStorage(templates);
    }

    dispatch(setTemplate(templates));
    if (templates.length > 0) {
      dispatch(selectTemplate(templates[0].id));
    }
  }, [dispatch]);

  return <>{children}</>;
}

export default function ClientProvider({ children }) {
  return (
    <Provider store={store}>
      <InitTemplatesLoader>{children}</InitTemplatesLoader>
    </Provider>
  );
}
