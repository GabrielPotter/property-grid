import type { JSONSchemaType } from "../types";

export const nestedSchema: JSONSchemaType = {
  title: "Window Config",
  type: "object", // ← fontos: konkrét "object"
  properties: {
    window: {
      type: "object", // ← szintén konkrét
      title: "Window",
      properties: {
        title: { type: "string", title: "Title" },
        width: { type: "number", title: "Width" },
        resizable: { type: "boolean", title: "Resizable" },
      },
    },
    theme: {
      type: "string",
      title: "Theme",
      enum: ["light", "dark", "system"],
    },
  },
};
